import { useEffect, useRef, useState } from "react";
import type { LandingBlock } from "../../lib/helpers";

export const isMouse = (pointer: string) => pointer === "mouse";

export function headlineText(item: LandingBlock) {
  return [item.extra?.headline_top, item.extra?.headline_middle, item.extra?.headline_bottom].filter(Boolean).join(" ");
}

export function useHeadline(item: LandingBlock) {
  const [displayed, setDisplayed] = useState(item);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (displayed === item) return;
    const heading = headingRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const letters = Array.from(heading?.querySelectorAll(".forge-letter") ?? []);
    if (!letters.length || reduced) {
      const frame = requestAnimationFrame(() => setDisplayed(item));
      return () => cancelAnimationFrame(frame);
    }

    const animations = letters.map((letter, index) => letter.animate([
      { transform: "translateY(0)", opacity: 1 },
      { transform: "translateY(-112%)", opacity: 0 },
    ], {
      delay: index * 5,
      duration: 190,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "forwards",
    }));

    let cancelled = false;
    Promise.all(animations.map((animation) => animation.finished)).then(() => {
      if (!cancelled) setDisplayed(item);
    }).catch(() => {});
    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
    };
  }, [displayed, item]);

  return { displayed, headingRef };
}

export function useBenchLamp() {
  const boardRef = useRef<HTMLDivElement>(null);
  const lampFrame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(lampFrame.current), []);

  function moveLamp(x: number, y: number) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(lampFrame.current);
    lampFrame.current = requestAnimationFrame(() => {
      boardRef.current?.style.setProperty("--lamp-x", `${x}%`);
      boardRef.current?.style.setProperty("--lamp-y", `${y}%`);
    });
  }

  return { boardRef, moveLamp };
}

export function useScrolledNav() {
  const [scrolled, setScrolled] = useState(false);
  const cueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cue = cueRef.current;
    if (!cue || !globalThis.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(cue);
    return () => observer.disconnect();
  }, []);

  return { cueRef, scrolled };
}
