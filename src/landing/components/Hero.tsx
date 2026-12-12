"use client";

import { useCallback, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import {
  consultationTopicKey, forgeHeading, inspectionId, navigationLabelKey, navHref, politeLiveRegion, serviceRadio, serviceTitle, whatsappKey,
} from "../lib/attributes";
import { assetPath, bind, hasLocation, imageAlt, readPath } from "../lib/bind";
import {
  buildServiceWhatsAppUrl, childBlocks, isMainBlock, sortedItems, readHeroMeta,
  type LandingBlock, type LandingItem, type LandingSection, type SectionComponentProps,
} from "../lib/helpers";
import { ForgeSplash } from "./forge/ForgeSplash";
import { headlineText, isMouse, useBenchLamp, useHeadline, useScrolledNav } from "./forge/hero-motion";
import { WorkshopLight } from "./forge/WorkshopLight";
import {
  benchMarks, defaultService, itemByIcon, letterStyle, markerPosition, partIds, parts, selectedTopic,
  serviceIds, services, workbench, workbenchStyle, type PartId, type ServiceId,
} from "./forge/workbench";
import "./forge/forge.css";

function HeadlineLine({ value = "", row, ...attributes }: { value?: string; row: number }) {
  return (
    <span className="forge-line" {...attributes}>
      {Array.from(value, (letter, column) => (
        <span key={column} className="forge-letter" style={letterStyle(row, column)}>
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
}

function ServiceHeadline({ service }: { section?: LandingSection; service: LandingBlock }) {
  const { displayed: choice, headingRef } = useHeadline(service);

  return (
    <h1 ref={headingRef} id={forgeHeading} className="forge-heading">
      <span className="sr-only">{headlineText(service)}</span>
      <span key={choice.id ?? choice.order} className="forge-heading-lines" aria-hidden="true">
        <HeadlineLine row={0} value={bind(choice, "extra.headline_top")} />
        <HeadlineLine row={1} value={bind(choice, "extra.headline_middle")} />
        <HeadlineLine row={2} value={bind(choice, "extra.headline_bottom")} />
      </span>
    </h1>
  );
}

function WorkbenchPhoto({ src, alt, ...attributes }: { src?: string | null; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...attributes} className="forge-board-photo" src={assetPath(src)}
      width={workbench.width} height={workbench.height} fetchPriority="high" alt={alt} />
  );
}

function BenchTools({
  block, highlighted, inspected, onInspect,
}: SectionComponentProps & {
  highlighted: readonly PartId[];
  inspected: PartId | null;
  onInspect: (id: PartId) => void;
}) {
  const items = sortedItems(block.items);
  return partIds.map((id) => {
    const item = items.find((entry) => entry.icon === id);
    if (!item) return null;
    const active = inspected === id;
    return (
      <button type="button" key={id} className="forge-part" style={parts[id]}
        aria-pressed={active} aria-label={serviceTitle(item)} aria-controls={inspectionId}
        data-active={active || undefined} data-highlighted={!inspected && highlighted.includes(id) || undefined}
        onClick={() => onInspect(id)}>
        <span className="forge-part-shadow" aria-hidden="true"><span className="forge-part-pixels" /></span>
        <span className="forge-part-tag" aria-hidden="true">{bind(item, "title")}</span>
      </button>
    );
  });
}

function Workbench({
  section, block, partsBlock, serviceId, inspected, onInspect,
}: SectionComponentProps & {
  partsBlock?: LandingBlock;
  serviceId: ServiceId;
  inspected: PartId | null;
  onInspect: (id: PartId) => void;
}) {
  const { boardRef, moveLamp } = useBenchLamp();
  const benchStyle = workbenchStyle(assetPath(block.image_url));

  return (
    <div className="forge-mat" style={benchStyle}>
      <div className="forge-ruler forge-ruler-x" aria-hidden="true">
        {benchMarks.map((value) => <span key={value} style={{ left: markerPosition(value) }}>{value / 10}</span>)}
      </div>
      <div className="forge-ruler forge-ruler-y" aria-hidden="true">
        {benchMarks.map((value) => <span key={value} style={{ top: markerPosition(value) }}>{value / 10}</span>)}
      </div>
      <div ref={boardRef} className="forge-board" data-inspecting={inspected !== null || undefined}
        onPointerMove={(event) => {
          if (!isMouse(event.pointerType)) return;
          const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
          if (width && height) moveLamp((event.clientX - left) / width * 100, (event.clientY - top) / height * 100);
        }}
        onPointerLeave={() => moveLamp(22, 12)}>
        <WorkbenchPhoto src={bind(block, "image_url")} alt={imageAlt(block)} />
        <div className="forge-board-dim" aria-hidden="true" />
        <div className="forge-lamp" aria-hidden="true" />
        {partsBlock && <BenchTools section={section} block={partsBlock} highlighted={services[serviceId].parts}
          inspected={inspected} onInspect={onInspect} />}
        <span key={serviceId} className="forge-sweep" aria-hidden="true" />
      </div>
    </div>
  );
}

function InspectionPart({ block, part: item, summary }: SectionComponentProps & { part: LandingItem; summary: ReactNode }) {
  return (
    <>
      <div className="forge-inspection-heading">
        {summary}
        <h2>{bind(item, "title")}</h2>
      </div>
      <p className="forge-inspection-detail" key={item.id ?? item.order ?? block.id}>{bind(item, "description")}</p>
    </>
  );
}

function ForgeHero({ section, block }: SectionComponentProps) {
  const [serviceId, setServiceId] = useState(defaultService);
  const [inspected, setInspected] = useState<PartId | null>(null);
  const [opened, setOpened] = useState(false);
  const { cueRef, scrolled } = useScrolledNav();
  const openHero = useCallback(() => setOpened(true), []);
  const { sectionId } = readHeroMeta(block);
  const homeHref = navHref(sectionId);
  const [partsBlock, ...choices] = childBlocks(section);
  const component = partsBlock?.items?.find((entry) => entry.icon === inspected);
  const choice = itemByIcon(choices, serviceId) ?? choices[0];
  const phone = readPath(block, whatsappKey);
  const whatsapp = buildServiceWhatsAppUrl(phone, readPath(block, consultationTopicKey));
  const discussHref = choice ? buildServiceWhatsAppUrl(phone, selectedTopic(choice, component)) : whatsapp;

  return (
    <section id={sectionId} className="forge-root" aria-labelledby={forgeHeading} data-open={opened} tabIndex={-1}>
      <span ref={cueRef} className="forge-scroll-cue" aria-hidden="true" />
      <header className="forge-nav" data-scrolled={scrolled}>
        <nav className="forge-container forge-nav-inner" aria-label={readPath(block, navigationLabelKey)}>
          <a href={homeHref} className="forge-nav-brand">
            <span className="forge-nav-word">{bind(block, "title")}<span aria-hidden="true">.</span></span>
          </a>
          <div className="forge-nav-center">
            <a href={homeHref}>{bind(block, "extra.home_link")}</a>
            <a href="#layanan">{bind(block, "extra.services_link")}</a>
            <a href="#tentang">{bind(block, "extra.about_link")}</a>
            <a href="#galeri">{bind(block, "extra.projects_link")}</a>
          </div>
          <a href="#kontak" className="forge-nav-contact">
            <span>{bind(block, "extra.contact_link")}</span> <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <div className="forge-hero">
        <WorkshopLight lit={opened} />
        <div className="forge-container forge-grid">
          <div className="forge-copy">
            <p className="forge-eyebrow">{bind(block, "subtitle")}</p>
            {choice && <ServiceHeadline section={section} service={choice} />}
            <p className="forge-description">{bind(block, "description")}</p>
            <div className="forge-actions">
              <a href={whatsapp} className="forge-button forge-primary">
                <span>{bind(block, "extra.consultation_cta")}</span> <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#layanan" className="forge-button forge-secondary">{bind(block, "extra.services_cta")}</a>
            </div>
            <div className="forge-meta">
              {hasLocation(block) && (
                <p><MapPin size={16} aria-hidden="true" /> <span>{bind(block, "extra.location_label")}</span></p>
              )}
              <a href={whatsapp}>
                <MessageCircle size={16} aria-hidden="true" /> <span>{bind(block, "extra.whatsapp_cta")}</span>
              </a>
            </div>
          </div>

          <div id="meja-rakit" className="forge-workbench">
            <fieldset className="forge-picker">
              <legend>{bind(block, "extra.picker_label")}</legend>
              <div className="forge-picker-options">
                {serviceIds.map((id) => {
                  const option = itemByIcon(choices, id);
                  if (!option) return null;
                  const { icon: Icon } = services[id];
                  return (
                    <label key={id}>
                      <input type="radio" name={serviceRadio} className="sr-only" checked={serviceId === id}
                        onChange={() => { setServiceId(id); setInspected(null); }} />
                      <span><Icon size={19} aria-hidden="true" /> <span>{bind(option, "subtitle")}</span></span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div id="ilustrasi-mesin" className="forge-board-anchor">
              <Workbench section={section} block={block} partsBlock={partsBlock}
                serviceId={serviceId} inspected={inspected}
                onInspect={(id) => setInspected((current) => current === id ? null : id)} />
            </div>

            <div className="forge-dock">
              <div id={inspectionId} className="forge-inspection" {...politeLiveRegion}>
                {component && partsBlock && choice ? (
                  <InspectionPart section={section} block={partsBlock} part={component}
                    summary={<p>{bind(choice, "title")}</p>} />
                ) : choice && (
                  <>
                    <div className="forge-inspection-heading">
                      <p>{bind(block, "extra.selection_label")}</p>
                      <h2>{bind(choice, "title")}</h2>
                    </div>
                    <p className="forge-inspection-detail" key={serviceId}>{bind(choice, "description")}</p>
                  </>
                )}
              </div>
              <a href={discussHref} className="forge-button forge-primary">
                <span>{bind(block, "extra.discuss_cta")}</span> <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <ForgeSplash section={section} block={block} onOpen={openHero} />
    </section>
  );
}

export function Hero(props: SectionComponentProps) {
  return isMainBlock(props.block) ? <ForgeHero {...props} /> : null;
}
