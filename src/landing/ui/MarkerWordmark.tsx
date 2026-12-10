import { useEffect, useRef, type CSSProperties, type RefObject } from "react";

const glyphs: Readonly<Record<string, { width: number; strokes: string[] }>> = {
  R: { width: 109, strokes: ["M14 0L16 -134", "M16 -133C41 -136 86 -144 94 -115S68 -74 17 -73", "M42 -73L100 -2"] },
  J: { width: 99, strokes: ["M92 -134L86 -35Q82 2 52 3Q21 5 10 -23"] },
  B: { width: 110, strokes: ["M15 0L14 -132", "M15 -131Q92 -145 94 -112Q95 -89 16 -73", "M16 -73Q99 -86 100 -43Q101 -6 16 0"] },
  G: { width: 118, strokes: ["M103 -105Q84 -142 49 -133Q13 -124 10 -68Q8 -13 48 -3Q102 7 108 -63L69 -62"] },
  A: { width: 111, strokes: ["M9 1L55 -134L102 -3", "M27 -48L84 -52"] },
  E: { width: 98, strokes: ["M89 -135L17 -132L12 -1L90 -4", "M15 -67L77 -72"] },
  S: { width: 108, strokes: ["M96 -113Q78 -140 44 -132Q10 -125 16 -91Q20 -75 56 -67Q100 -58 94 -29Q88 8 48 2Q22 -1 9 -19"] },
  I: { width: 67, strokes: ["M10 -132L58 -135", "M35 -134L31 -2", "M9 1L57 -3"] },
};

const hand = [-10, 6, -7, 7, -8, 5, -5, 8, -6];
const strokeWidth = 28;

export function arrangeMarkerWords(words: string[]) {
  const lines = words.map((line) => line.trim().toUpperCase()).filter(Boolean);
  if (!lines.length || lines.some((line) => [...line].some((letter) => !glyphs[letter]))) return null;

  const widths = lines.map((line) => {
    const scale = lines.length > 1 && line.length <= 3 ? 1.65 : 1.1;
    const width = [...line].reduce((sum, ch) => sum + glyphs[ch].width * scale, 0);
    return { scale, width };
  });
  const width = Math.max(...widths.map((line) => line.width));
  let order = 0;
  const letters = lines.flatMap((line, row) => {
    const { scale, width: lineWidth } = widths[row];
    let x = (width - lineWidth) / 2;
    return [...line].map((ch) => {
      const glyph = glyphs[ch];
      const advance = glyph.width * scale;
      const angle = hand[order % hand.length];
      const y = row * 178 + (order % 2 ? -5 : 5);
      const letter = { ...glyph, x, y, scale, angle, centerX: x + advance / 2, order, row };
      x += advance;
      order += 1;
      return letter;
    });
  });

  return {
    letters,
    viewBox: `-56 -190 ${width + 112} ${(lines.length - 1) * 178 + 244}`,
    lines: widths.map(({ width: lineWidth }, row) => ({
      letters: letters.filter((letter) => letter.row === row),
      viewBox: `${(width - lineWidth) / 2 - 56} ${row * 178 - 190} ${lineWidth + 112} 244`,
    })),
  };
}

type MarkerDrawing = Pick<NonNullable<ReturnType<typeof arrangeMarkerWords>>, "letters" | "viewBox">;

type Axis = { position: number; velocity: number };

function advance(axis: Axis, target: number, dt: number) {
  axis.velocity += (74 * (target - axis.position) - 12 * axis.velocity) * dt;
  axis.position += axis.velocity * dt;
  return Math.abs(target - axis.position) + Math.abs(axis.velocity) > 0.12;
}

function axis(): Axis {
  return { position: 0, velocity: 0 };
}

export function MarkerWordmark({
  drawing,
  className,
  label,
  svgRef,
  draw,
}: {
  drawing: MarkerDrawing;
  className: string;
  label?: string;
  svgRef?: RefObject<SVGSVGElement | null>;
  draw?: boolean;
}) {
  const localRef = useRef<SVGSVGElement>(null);
  const markerRef = svgRef ?? localRef;

  useEffect(() => {
    if (!markerRef.current) return;
    const svg = markerRef.current;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const glyphs = [...svg.querySelectorAll<SVGGElement>("[data-marker-letter]")];
    const springs = drawing.letters.map(() => ({ x: axis(), y: axis(), rotation: axis() }));
    let cursor: DOMPoint | null = null;
    let drag: { index: number; pointerId: number; x: number; y: number } | null = null;
    let frame = 0;
    let lastTime = 0;

    function update(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      let moving = false;

      drawing.letters.forEach((letter, index) => {
        const spring = springs[index];
        const dx = (cursor?.x ?? letter.centerX) - letter.centerX;
        const dy = (cursor?.y ?? letter.y - 64) - (letter.y - 64);
        const influence = cursor ? Math.exp(-(dx * dx + dy * dy) / 46000) : 0;
        const held = cursor && drag?.index === index ? drag : null;
        const x = held && cursor ? Math.max(-80, Math.min(80, cursor.x - held.x)) : dx * influence * 0.09;
        const y = held && cursor ? Math.max(-48, Math.min(48, cursor.y - held.y)) : -16 * influence;
        const rotation = advance(spring.rotation, dx * influence * 0.045, dt);
        const horizontal = advance(spring.x, x, dt);
        const vertical = advance(spring.y, y, dt);
        moving ||= rotation || horizontal || vertical;
        glyphs[index].setAttribute("transform", `translate(${spring.x.position.toFixed(2)} ${spring.y.position.toFixed(2)}) rotate(${spring.rotation.position.toFixed(2)} ${letter.width * letter.scale / 2} -65)`);
      });

      frame = moving ? requestAnimationFrame(update) : 0;
    }

    function wake() {
      if (frame || reduce.matches) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(update);
    }

    function updateCursor(event: PointerEvent) {
      if (event.pointerType === "touch" || reduce.matches) return false;
      const matrix = svg.getScreenCTM();
      if (!matrix) return false;
      cursor = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      return true;
    }

    function onMove(event: PointerEvent) {
      if (updateCursor(event)) wake();
    }

    function onDown(event: PointerEvent) {
      if (drag || event.button !== 0 || !updateCursor(event) || !cursor) return;
      const hit = event.target instanceof Element ? event.target.closest<SVGGElement>("[data-marker-letter]") : null;
      const index = hit ? glyphs.indexOf(hit) : -1;
      if (index >= 0) {
        const spring = springs[index];
        drag = { index, pointerId: event.pointerId, x: cursor.x - spring.x.position, y: cursor.y - spring.y.position };
        svg.setPointerCapture(event.pointerId);
        svg.setAttribute("data-dragging", "");
        event.preventDefault();
      } else {
        const point = cursor;
        drawing.letters.forEach((letter, position) => {
          const distance = Math.hypot(letter.centerX - point.x, letter.y - 64 - point.y);
          springs[position].y.velocity -= 320 * Math.exp(-(distance * distance) / 44000);
        });
      }
      wake();
    }

    function onUp(event: PointerEvent) {
      if (drag?.pointerId !== event.pointerId) return;
      drag = null;
      cursor = null;
      svg.removeAttribute("data-dragging");
      wake();
    }

    function onLeave() {
      if (drag) return;
      cursor = null;
      wake();
    }

    function reset() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      cursor = null;
      const pointerId = drag?.pointerId;
      drag = null;
      svg.removeAttribute("data-dragging");
      if (pointerId !== undefined && svg.hasPointerCapture(pointerId)) svg.releasePointerCapture(pointerId);
      glyphs.forEach((glyph, index) => {
        glyph.removeAttribute("transform");
        springs[index] = { x: axis(), y: axis(), rotation: axis() };
      });
    }

    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);
    svg.addEventListener("pointerdown", onDown);
    svg.addEventListener("pointerup", onUp);
    svg.addEventListener("pointercancel", onUp);
    svg.addEventListener("lostpointercapture", onUp);
    reduce.addEventListener("change", reset);

    return () => {
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
      svg.removeEventListener("pointerdown", onDown);
      svg.removeEventListener("pointerup", onUp);
      svg.removeEventListener("pointercancel", onUp);
      svg.removeEventListener("lostpointercapture", onUp);
      reduce.removeEventListener("change", reset);
      reset();
    };
  }, [drawing, markerRef]);

  return (
    <svg ref={markerRef} className={className} viewBox={drawing.viewBox}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      data-draw={draw || undefined} fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round">
      {drawing.letters.map((letter) => (
        <g key={letter.order} transform={`translate(${letter.x} ${letter.y}) rotate(${letter.angle} ${letter.width * letter.scale / 2} -65)`}
          style={{ "--marker-order": letter.order } as CSSProperties}>
          <g data-marker-letter={letter.order}>
            <g transform={`scale(${letter.scale} 1)`}>
              {letter.strokes.map((d, index) => (
                <path key={`outline-${d}`} d={d} pathLength={1} stroke="var(--footer-bg, #0b0b0a)" strokeWidth={strokeWidth + 16}
                  style={{ "--marker-stroke": index } as CSSProperties} />
              ))}
              {letter.strokes.map((d, index) => (
                <path key={d} d={d} pathLength={1} style={{ "--marker-stroke": index } as CSSProperties} />
              ))}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
