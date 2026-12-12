"use client";

import { ArrowUpRight } from "lucide-react";
import { bind, hasDescription, hasImage, readPath } from "../lib/bind";
import { buildServiceWhatsAppUrl, childBlocks, isMainBlock, type SectionComponentProps } from "../lib/helpers";
import { consultationLabelKey, consultationTopicKey, serviceTitle, servicesHeading, whatsappKey } from "../lib/attributes";
import { formatNumber, useServiceScroll } from "../lib/service-scroll";
import { LandingImage } from "../ui/LandingImage";
import "./services.css";

function ServicesContent({ section, block }: SectionComponentProps) {
  const items = childBlocks(section);
  const { active, listRef } = useServiceScroll(items.length);
  const phone = readPath(block, whatsappKey);

  if (!items.length) return null;

  return (
    <section className="rjb-services" id="layanan" aria-labelledby={servicesHeading}>
      <div className="forge-container">
        <header className="rjb-services-heading">
          <h2 id={servicesHeading}>{bind(block, "title")}</h2>
          <p>{bind(block, "description")}</p>
        </header>

        <div className="rjb-services-layout">
          <ol className="rjb-services-list" ref={listRef}>
            {items.map((service, index) => {
              const href = buildServiceWhatsAppUrl(phone, serviceTitle(service) || readPath(block, consultationTopicKey));

              return (
                <li key={service.id ?? service.order ?? index} data-active={index === active || undefined}>
                  <article className="rjb-service">
                    {hasImage(service) && (
                      <div className="rjb-service-photo rjb-service-photo-inline">
                        <LandingImage src={bind(service, "image_url")} alt="" fill sizes="(min-width: 640px) 65vw, calc(100vw - 40px)" />
                      </div>
                    )}
                    <span className="rjb-service-index" aria-hidden="true">{formatNumber(index + 1)}</span>
                    <h3>{bind(service, "title")}</h3>
                    {hasDescription(service) && <p>{bind(service, "description")}</p>}
                    {href && (
                      <a href={href} aria-label={readPath(service, consultationLabelKey)}>
                        <span>{bind(block, "extra.consultation_button")}</span> <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>

          <div className="rjb-service-stage" aria-hidden="true">
            {items.map((service, index) => {
              return (
                <figure
                  key={service.id ?? service.order ?? index}
                  className="rjb-service-slide"
                  data-active={index === active || undefined}
                >
                  {hasImage(service) && (
                    <div className="rjb-service-photo">
                      <LandingImage src={bind(service, "image_url")} alt="" fill sizes="(min-width: 1700px) 840px, 52vw" />
                    </div>
                  )}
                  <figcaption>
                    <span>{bind(service, "title")}</span>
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

export function Services(props: SectionComponentProps) {
  return isMainBlock(props.block) ? <ServicesContent {...props} /> : null;
}
