"use client";

import { useEffect, useRef } from "react";

const vertexSource = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uTime;
uniform float uReveal;
uniform float uFollow;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
    mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 size = uRes / min(uRes.x, uRes.y);
  vec2 p = uv * size;
  vec2 dir = normalize(vec2(.62 + sin(uTime * .07) * .035 + (uPointer.x - .5) * .08 * uFollow, -1));
  vec2 d = p - vec2(size.x * .08, size.y + .32);
  float along = dot(d, dir);
  float across = dot(d, vec2(-dir.y, dir.x));
  float width = max(.01, .2 + along * .24);
  float opening = smoothstep(0.0, 1.0, uReveal);
  float reach = width * mix(.04, 1.0, opening);
  float shape = (1.0 - smoothstep(reach * .3, reach, abs(across)))
    * smoothstep(0.0, .35, along) * exp(-along * .5) * opening;
  shape *= .5 + .5 * smoothstep(0.0, .07, abs(across / width));
  shape *= .65 + .35 * smoothstep(0.0, .05, abs(along - .85));
  float dust = 0.0;
  if (shape > .001) {
    vec2 q = p * 24.0 + vec2(sin(uTime * .18), -uTime * .3);
    vec2 id = floor(q);
    float h = hash(id);
    vec2 center = vec2(hash(id + 3.1), hash(id + 7.7));
    dust = step(.86, h) * (1.0 - smoothstep(0.0, .045, length(fract(q) - center)));
    dust *= smoothstep(.02, .35, shape) * (.55 + .45 * sin(uTime + h * 30.0));
  }
  float haze = .5 + .9 * noise(p * vec2(3.5, 4.5) + vec2(uTime * .03, -uTime * .045));
  vec2 lamp = p - uPointer * size;
  float glow = exp(-dot(lamp, lamp) * 7.0) * uFollow;
  vec3 color = vec3(.078) + vec3(1, .74, .52) * (shape * haze * .17 + dust * .23 + glow * .05);
  color *= 1.0 - .28 * smoothstep(.35, 1.25, length((uv - .5) * vec2(1.2, 1)));
  color += (hash(gl_FragCoord.xy) - .5) * .018;
  fragColor = vec4(color, 1);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

export function WorkshopLight({ lit }: { lit: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !lit) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    let dispose: (() => void) | undefined;

    const setup = () => {
      if (motion.matches) return;
      const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!gl) return;

      const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
      const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
      const program = gl.createProgram();
      const vao = gl.createVertexArray();
      const release = () => {
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
        gl.deleteProgram(program);
        gl.deleteVertexArray(vao);
      };
      if (!vertex || !fragment || !program || !vao) {
        release();
        return;
      }
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        release();
        return;
      }
      gl.useProgram(program);
      gl.bindVertexArray(vao);

      const resolution = gl.getUniformLocation(program, "uRes");
      const timeLocation = gl.getUniformLocation(program, "uTime");
      const mouseLocation = gl.getUniformLocation(program, "uPointer");
      const revealLocation = gl.getUniformLocation(program, "uReveal");
      const followLocation = gl.getUniformLocation(program, "uFollow");
      let frame = 0;
      let last = 0;
      let elapsed = 0;
      let visible = false;
      const target = { x: .3, y: .7 };
      const current = { ...target };

      const resize = () => {
        const scale = Math.min(window.devicePixelRatio, 1.5) * .75;
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(resolution, canvas.width, canvas.height);
      };

      const draw = (now: number) => {
        elapsed += last ? Math.min(now - last, 50) / 1000 : 0;
        last = now;
        current.x += (target.x - current.x) * .04;
        current.y += (target.y - current.y) * .04;
        gl.uniform1f(timeLocation, elapsed);
        gl.uniform1f(revealLocation, Math.min(1, elapsed / 1.8));
        gl.uniform1f(followLocation, pointer.matches ? .35 : 0);
        gl.uniform2f(mouseLocation, current.x, current.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        frame = requestAnimationFrame(draw);
      };

      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      };

      const sync = () => {
        if (visible && !document.hidden) {
          if (!frame) frame = requestAnimationFrame(draw);
        } else {
          stop();
        }
      };

      const move = (event: PointerEvent) => {
        if (!pointer.matches || !visible || event.pointerType !== "mouse") return;
        const { left, top, width, height } = canvas.getBoundingClientRect();
        if (!width || !height) return;
        target.x = (event.clientX - left) / width;
        target.y = 1 - (event.clientY - top) / height;
      };

      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      const sizeObserver = new ResizeObserver(resize);
      resize();
      viewObserver.observe(canvas);
      sizeObserver.observe(canvas);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("pointermove", move, { passive: true });
      canvas.dataset.ready = "true";

      return () => {
        stop();
        delete canvas.dataset.ready;
        viewObserver.disconnect();
        sizeObserver.disconnect();
        document.removeEventListener("visibilitychange", sync);
        window.removeEventListener("pointermove", move);
        release();
      };
    };

    const restart = () => {
      dispose?.();
      dispose = setup();
    };
    const lost = (event: Event) => {
      event.preventDefault();
      dispose?.();
      dispose = undefined;
    };

    restart();
    motion.addEventListener("change", restart);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restart);
    return () => {
      dispose?.();
      motion.removeEventListener("change", restart);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restart);
    };
  }, [lit]);

  return (
    <div className="forge-light" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
