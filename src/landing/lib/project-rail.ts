import { useEffect, useRef, useState, type PointerEvent } from "react";

function scrollMotion(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

export function useProjectRail(projectCount: number) {
  const scroller = useRef<HTMLUListElement>(null);
  const drag = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = scroller.current;
    if (!rail) return;

    const sync = () => {
      const start = rail.scrollLeft <= 1;
      const end = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    };

    const observer = new ResizeObserver(sync);
    observer.observe(rail);
    Array.from(rail.children).forEach((child) => observer.observe(child));
    rail.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", sync);
    };
  }, [projectCount]);

  function move(direction: -1 | 1) {
    const rail = scroller.current;
    const [first, second] = rail?.children ?? [];
    if (!rail || !(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return;
    rail.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft), behavior: scrollMotion() });
  }

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    const rail = event.currentTarget;
    if (event.pointerType !== "mouse" || event.button !== 0 || rail.scrollWidth <= rail.clientWidth) return;
    if (event.clientY >= rail.getBoundingClientRect().top + rail.clientHeight) return;

    event.preventDefault();
    rail.focus({ preventScroll: true });
    rail.setPointerCapture(event.pointerId);
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: rail.scrollLeft };
  }

  function dragRail(event: PointerEvent<HTMLUListElement>) {
    const session = drag.current;
    if (session?.pointerId !== event.pointerId) return;

    const rail = event.currentTarget;
    const distance = event.clientX - session.startX;
    if (!rail.hasAttribute("data-dragging") && Math.abs(distance) < 4) return;

    rail.setAttribute("data-dragging", "");
    rail.scrollLeft = session.startScroll - distance;
  }

  function stopDrag(event: PointerEvent<HTMLUListElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    const rail = event.currentTarget;

    if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
    if (!rail.hasAttribute("data-dragging")) return;

    const position = rail.scrollLeft;
    const end = rail.scrollWidth - rail.clientWidth;
    const cards = Array.from(rail.children) as HTMLElement[];
    const origin = cards[0]?.offsetLeft ?? 0;
    const targets = cards.slice(0, -1).map((card) => Math.min(end, card.offsetLeft - origin));
    const nearest = [...targets, end].reduce((best, edge) =>
      Math.abs(edge - position) < Math.abs(best - position) ? edge : best, 0);

    rail.removeAttribute("data-dragging");
    rail.scrollTo({ left: nearest, behavior: scrollMotion() });
  }

  return { scroller, edges, move, startDrag, dragRail, stopDrag };
}
