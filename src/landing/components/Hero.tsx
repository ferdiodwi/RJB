"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, domAnimation, LazyMotion, m, MotionConfig, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { buildServiceWhatsAppUrl, isMainBlock, readHeroMeta, type SectionComponentProps } from "../lib/helpers";
import { bind } from "../lib/bind";
import { ForgeSplash } from "./forge/ForgeSplash";
import { WorkshopLight } from "./forge/WorkshopLight";
import { partIds, parts, services, workbench, type PartId } from "./forge/workbench";
import "./forge/forge.css";

const ease = [0.22, 1, 0.36, 1] as const;
const marks = Array.from({ length: 11 }, (_, index) => index * 10);
const serviceIds = Object.keys(services) as (keyof typeof services)[];
const workbenchStyle = {
  "--forge-source-ratio": workbench.width / workbench.height,
  "--forge-bench": `url("${workbench.src}")`,
} as CSSProperties;

function ServiceHeadline({ serviceId }: { serviceId: keyof typeof services }) {
  const lines = services[serviceId].headline;
  const reduceMotion = useReducedMotion();

  return (
    <h1 id="forge-heading" className="forge-heading">
      <span className="sr-only">{lines.join(" ")}</span>
      <AnimatePresence initial={false} mode="wait">
        <m.span key={serviceId} className="forge-heading-lines" aria-hidden="true">
          {lines.map((line, row) => (
            <span key={line} className="forge-line">
              {Array.from(line, (letter, column) => (
                <m.span
                  key={column}
                  className="forge-letter"
                  initial={reduceMotion ? false : { y: "112%", opacity: 0 }}
                  animate={{
                    y: "0%",
                    opacity: 1,
                    transition: { delay: reduceMotion ? 0 : row * 0.055 + column * 0.018, duration: reduceMotion ? 0 : 0.43, ease },
                  }}
                  exit={reduceMotion ? { transition: { duration: 0 } } : {
                    y: "-112%",
                    opacity: 0,
                    transition: { delay: row * 0.018 + column * 0.01, duration: 0.19, ease },
                  }}
                >
                  {letter === " " ? "\u00a0" : letter}
                </m.span>
              ))}
            </span>
          ))}
        </m.span>
      </AnimatePresence>
    </h1>
  );
}

function Workbench({
  serviceId, inspected, onInspect,
}: {
  serviceId: keyof typeof services;
  inspected: PartId | null;
  onInspect: (id: PartId) => void;
}) {
  const boardRef = useRef<HTMLDivElement>(null);
  const lampFrame = useRef(0);
  const reduceMotion = useReducedMotion();
  const highlighted: readonly PartId[] = services[serviceId].parts;

  useEffect(() => () => cancelAnimationFrame(lampFrame.current), []);

  function moveLamp(x: number, y: number) {
    cancelAnimationFrame(lampFrame.current);
    lampFrame.current = requestAnimationFrame(() => {
      boardRef.current?.style.setProperty("--lamp-x", `${x}%`);
      boardRef.current?.style.setProperty("--lamp-y", `${y}%`);
    });
  }

  return (
    <div className="forge-mat">
      <div className="forge-ruler forge-ruler-x" aria-hidden="true">
        {marks.map((value) => <span key={value} style={{ left: `${value}%` }}>{value / 10}</span>)}
      </div>
      <div className="forge-ruler forge-ruler-y" aria-hidden="true">
        {marks.map((value) => <span key={value} style={{ top: `${value}%` }}>{value / 10}</span>)}
      </div>
      <div
        ref={boardRef}
        className="forge-board"
        data-inspecting={inspected !== null || undefined}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || reduceMotion) return;
          const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
          if (!width || !height) return;
          moveLamp((event.clientX - left) / width * 100, (event.clientY - top) / height * 100);
        }}
        onPointerLeave={() => moveLamp(22, 12)}
      >
        {/* Reuse the same image URL for the board and the clipped paint on each component. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="forge-board-photo"
          src={workbench.src}
          width={workbench.width}
          height={workbench.height}
          fetchPriority="high"
          alt={workbench.alt}
        />
        <div className="forge-board-dim" aria-hidden="true" />
        <div className="forge-lamp" aria-hidden="true" />
        {partIds.map((id) => {
          const component = parts[id];
          const active = inspected === id;
          return (
            <button
              type="button"
              key={id}
              className="forge-part"
              style={component.style}
              aria-pressed={active}
              aria-label={component.name}
              aria-controls="forge-inspection"
              data-active={active || undefined}
              data-highlighted={!inspected && highlighted.includes(id) || undefined}
              onClick={() => onInspect(id)}
            >
              <span className="forge-part-shadow" aria-hidden="true"><span className="forge-part-pixels" /></span>
              <span className="forge-part-tag" aria-hidden="true">{component.name}</span>
            </button>
          );
        })}
        {!reduceMotion && (
          <m.span key={serviceId} className="forge-sweep" aria-hidden="true"
            initial={{ x: "-100%", opacity: .5 }}
            animate={{ x: "220%", opacity: 0 }}
            transition={{ duration: 0.68, ease }}
          />
        )}
      </div>
    </div>
  );
}

function ForgeHero({ block }: SectionComponentProps) {
  const [serviceId, setServiceId] = useState<keyof typeof services>("engine");
  const [inspected, setInspected] = useState<PartId | null>(null);
  const [opened, setOpened] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cueRef = useRef<HTMLSpanElement>(null);
  const openHero = useCallback(() => setOpened(true), []);
  const { sectionId } = readHeroMeta(block);
  const brand = block.title || "Garasi RJB";
  const service = services[serviceId];
  const component = inspected ? parts[inspected] : null;
  const location = bind(block, "extra.location_label");
  const phone = bind(block, "extra.whatsapp_number");
  const whatsapp = buildServiceWhatsAppUrl(phone, "Servis atau modifikasi motor");
  const selection = component ? `${service.title}. Komponen yang ingin saya bahas: ${component.name}.` : service.title;
  const discussHref = buildServiceWhatsAppUrl(phone, selection);

  useEffect(() => {
    const cue = cueRef.current;
    if (!cue || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0));
    observer.observe(cue);
    return () => observer.disconnect();
  }, []);

  return (
    <section id={sectionId} className="forge-root" aria-labelledby="forge-heading" data-open={opened} style={workbenchStyle}>
      <span ref={cueRef} className="forge-scroll-cue" aria-hidden="true" />
      <header className="forge-nav" data-scrolled={scrolled}>
        <nav className="forge-container forge-nav-inner" aria-label="Navigasi utama">
          <a href={`#${sectionId}`} className="forge-nav-brand">
            <span className="forge-nav-word">{brand}<span aria-hidden="true">.</span></span>
          </a>
          <div className="forge-nav-center">
            <a href={`#${sectionId}`}>Beranda</a>
            <a href="#layanan">Layanan</a>
            <a href="#tentang">Tentang</a>
            <a href="#galeri">Proyek</a>
          </div>
          <a href="#kontak" className="forge-nav-contact">
            Hubungi Kami <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <div className="forge-hero">
        <WorkshopLight lit={opened} />
        <div className="forge-container forge-grid">
          <div className="forge-copy">
            <p className="forge-eyebrow">Bengkel performance</p>
            <ServiceHeadline serviceId={serviceId} />
            <p className="forge-description">
              Servis, modifikasi mesin, dan tuning motor 2 tak &amp; 4 tak. Dari pemakaian harian hingga persiapan balap.
            </p>
            <div className="forge-actions">
              <a href={whatsapp} className="forge-button forge-primary">
                Konsultasi Motor <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#layanan" className="forge-button forge-secondary">Lihat Layanan</a>
            </div>
            <div className="forge-meta">
              {location && (
                <p><MapPin size={16} aria-hidden="true" /> {location}</p>
              )}
              <a href={whatsapp} aria-label="Diskusikan kebutuhanmu via WhatsApp">
                <MessageCircle size={16} aria-hidden="true" /> Diskusikan kebutuhanmu
              </a>
            </div>
          </div>

          <div id="meja-rakit" className="forge-workbench">
            <fieldset className="forge-picker">
              <legend>Apa kebutuhan motormu?</legend>
              <div className="forge-picker-options">
                {serviceIds.map((id) => {
                  const choice = services[id];
                  const Icon = choice.icon;
                  return (
                    <label key={id}>
                      <input
                        type="radio"
                        name="forge-service"
                        className="sr-only"
                        checked={serviceId === id}
                        onChange={() => {
                          setServiceId(id);
                          setInspected(null);
                        }}
                      />
                      <span><Icon size={19} aria-hidden="true" /> {choice.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div id="ilustrasi-mesin" className="forge-board-anchor">
              <Workbench serviceId={serviceId} inspected={inspected}
                onInspect={(id) => setInspected((current) => current === id ? null : id)}
              />
            </div>

            <div className="forge-dock">
              <div id="forge-inspection" className="forge-inspection" aria-live="polite" aria-atomic="true">
                <div className="forge-inspection-heading">
                  <p>{component ? service.title : "Layanan pilihan"}</p>
                  <h2>{component?.name ?? service.title}</h2>
                </div>
                <p className="forge-inspection-detail" key={inspected ?? serviceId}>
                  {component?.description ?? service.description}
                </p>
              </div>
              <a href={discussHref} className="forge-button forge-primary" aria-label="Diskusikan pilihan via WhatsApp">
                Diskusikan <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <ForgeSplash onOpen={openHero} />
    </section>
  );
}

export function Hero(props: SectionComponentProps) {
  if (!isMainBlock(props.block)) return null;

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ForgeHero {...props} />
      </MotionConfig>
    </LazyMotion>
  );
}
