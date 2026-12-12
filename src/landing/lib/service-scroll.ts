import { useEffect, useRef, useState } from "react";

const stickyLayout = "(min-width: 960px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
export const formatNumber = (number: number) => String(number).padStart(2, "0");

export function useServiceScroll(itemCount: number) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.children);
    const layout = window.matchMedia(stickyLayout);
    let frame: number | null = null;

    const sync = () => {
      frame = null;
      if (!layout.matches) return;
      const marker = window.innerHeight * 0.54;
      let current = 0;

      for (const [index, row] of rows.entries()) {
        if (row.getBoundingClientRect().top > marker) break;
        current = index;
      }

      setActive(current);
    };

    const schedule = () => {
      if (frame === null && layout.matches) frame = requestAnimationFrame(sync);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    layout.addEventListener("change", schedule);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      layout.removeEventListener("change", schedule);
    };
  }, [itemCount]);

  return { active, listRef };
}
