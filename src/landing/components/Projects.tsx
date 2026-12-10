"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { bind, imagePath } from "../lib/bind";
import { childBlocks, isMainBlock, type SectionComponentProps } from "../lib/helpers";
import "./projects.css";

function scrollMotion(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

export function Projects({ section, block }: SectionComponentProps) {
  const scroller = useRef<HTMLUListElement>(null);
  const drag = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const projects = childBlocks(section);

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
  }, []);

  if (!isMainBlock(block) || !projects.length) return null;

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

  return (
    <section id="galeri" className="rjb-projects" aria-labelledby="rjb-projects-heading">
      <div className="forge-container">
        <header className="rjb-projects-heading">
          <h2 id="rjb-projects-heading">{block.title}</h2>
          <p>{block.description}</p>
        </header>

        <div className="rjb-project-viewport">
          {projects.length > 1 && (
            <>
              <button type="button" className="rjb-project-arrow rjb-project-prev"
                aria-label="Geser ke kiri" aria-controls="rjb-project-rail" aria-disabled={edges.start}
                onClick={() => { if (!edges.start) move(-1); }}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="rjb-project-arrow rjb-project-next"
                aria-label="Geser ke kanan" aria-controls="rjb-project-rail" aria-disabled={edges.end}
                onClick={() => { if (!edges.end) move(1); }}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </>
          )}

          <ul id="rjb-project-rail" className="rjb-project-rail" ref={scroller}
            tabIndex={0} aria-label="Galeri proyek, bisa digeser ke samping" data-lenis-prevent-horizontal
            onPointerDown={startDrag}
            onPointerMove={dragRail}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            onLostPointerCapture={stopDrag}>
            {projects.map((project) => {
              const image = imagePath(project);
              return (
                <li key={project.id ?? project.order} className="rjb-project-card">
                  {image && (
                    <div className="rjb-project-image">
                      <Image src={image} alt={bind(project, "extra.image_alt")} fill draggable={false}
                        sizes="(min-width: 1650px) 575px, (min-width: 900px) 36vw, (min-width: 640px) 54vw, 80vw" />
                    </div>
                  )}
                  <div className="rjb-project-card-copy">
                    <span className="rjb-project-type">{project.subtitle}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
