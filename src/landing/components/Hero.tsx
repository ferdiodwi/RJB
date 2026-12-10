"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bind, imagePath } from "../lib/bind";
import { isMainBlock, readHeroMeta, type SectionComponentProps } from "../lib/helpers";

export function Hero({ block }: SectionComponentProps) {
  const rootRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [cutawayReady, setCutawayReady] = useState(false);
  const cutawayPath = bind(block, "extra.cutaway_image_url");

  useEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene || !cutawayReady) return;

    const frame = root.querySelector(".cover-photo");
    const layer = root.querySelector(".cover-cutaway");
    const [leftTitle, rightTitle] = root.querySelectorAll("[data-cover-title]");
    if (!frame || !layer || !leftTitle || !rightTitle) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 600px)", () => {
      root.setAttribute("data-cover-scrub", "");
      const wide = () => window.matchMedia("(min-width: 801px)").matches;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .fromTo(frame, { scale: 1 }, { scale: () => wide() ? 1.72 : 1.5, duration: 0.84, ease: "sine.inOut" }, 0)
        .fromTo(leftTitle, { xPercent: 0, opacity: 1 }, { xPercent: -34, opacity: 0, duration: 0.28 }, 0.04)
        .fromTo(rightTitle, { xPercent: 0, opacity: 1 }, { xPercent: 34, opacity: 0, duration: 0.28 }, 0.04)
        .fromTo(layer, { "--cover-cutaway-reveal": "0%" }, {
          "--cover-cutaway-reveal": "100%",
          duration: 0.41,
          ease: "sine.inOut",
        }, 0.2);
      ScrollTrigger.refresh(true);

      return () => {
        root.removeAttribute("data-cover-scrub");
        ScrollTrigger.refresh(true);
      };
    });

    return () => media.revert();
  }, [cutawayReady]);

  if (!isMainBlock(block)) return null;

  const meta = readHeroMeta(block);
  const title = [block.title, block.subtitle].map((word) => word?.trim() ?? "").filter(Boolean);

  return (
    <section id={meta.sectionId} ref={rootRef} className="workshop-cover" aria-labelledby="cover-heading"
      data-cutaway-ready={cutawayReady || undefined}>
      <div id={cutawayPath ? "ilustrasi-mesin" : undefined} className="cover-scene" ref={sceneRef}>
        <div className="cover-stage">
          <div className="cover-showcase">
            <div className="cover-backdrop" aria-hidden="true">
              <Image src={imagePath(block)} alt="" fill sizes="100vw" />
            </div>
            <h1 id="cover-heading" className="cover-heading" aria-label={title.join(" ").trim()}>
              {title.map((word, index) => (
                <span className="cover-line" data-cover-title key={index}>
                  <span data-hero-line>{word}</span>
                </span>
              ))}
            </h1>
            <div className="cover-photo">
              <Image src={imagePath(block)} alt={meta.imageAlt} fill preload sizes="(max-width: 800px) 150vw, 100vw" />
              {cutawayPath && (
                <div className="cover-cutaway">
                  <Image key={cutawayPath} src={cutawayPath} alt="" fill loading="eager" unoptimized
                    onLoad={() => setCutawayReady(true)} onError={() => setCutawayReady(false)} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
