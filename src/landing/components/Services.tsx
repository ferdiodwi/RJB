"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { bind, imagePath } from "../lib/bind";
import { buildServiceWhatsAppUrl, sortedItems, type SectionComponentProps } from "../lib/helpers";
import "./services.css";

const stickyLayout = "(min-width: 960px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";
const formatNumber = (number: number) => String(number).padStart(2, "0");

export function Services({ block }: SectionComponentProps) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const items = sortedItems(block.items);
  const phone = bind(block, "extra.whatsapp_number");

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
  }, [items.length]);

  if (!items.length) return null;

  return (
    <section className="rjb-services" id="layanan" aria-labelledby="rjb-services-heading">
      <div className="forge-container">
        <header className="rjb-services-heading">
          <h2 id="rjb-services-heading">{block.title}</h2>
          <p>{block.description}</p>
        </header>

        <div className="rjb-services-layout">
          <ol className="rjb-services-list" ref={listRef}>
            {items.map((item, index) => {
              const image = imagePath(item);
              const href = buildServiceWhatsAppUrl(phone, item.title ?? "Layanan bengkel");

              return (
                <li key={item.id ?? item.order ?? index} data-active={index === active || undefined}>
                  <article className="rjb-service">
                    {image && (
                      <div className="rjb-service-photo rjb-service-photo-inline">
                        <Image src={image} alt="" fill sizes="(min-width: 640px) 65vw, calc(100vw - 40px)" />
                      </div>
                    )}
                    <span className="rjb-service-index" aria-hidden="true">{formatNumber(index + 1)}</span>
                    <h3>{item.title}</h3>
                    {item.description && <p>{item.description}</p>}
                    {href && (
                      <a href={href} aria-label={`Konsultasi ${item.title ?? "layanan"} via WhatsApp`}>
                        Konsultasi <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>

          <div className="rjb-service-stage" aria-hidden="true">
            {items.map((item, index) => {
              const image = imagePath(item);
              return (
                <figure
                  key={item.id ?? item.order ?? index}
                  className="rjb-service-slide"
                  data-active={index === active || undefined}
                >
                  {image && (
                    <div className="rjb-service-photo">
                      <Image src={image} alt="" fill sizes="(min-width: 1700px) 840px, 52vw" />
                    </div>
                  )}
                  <figcaption>
                    <span>{item.title}</span>
                    <span>{formatNumber(index + 1)} / {formatNumber(items.length)}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
