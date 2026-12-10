"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function usePageMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const heroLines = root.querySelectorAll("[data-hero-line]");
      if (heroLines.length) {
        gsap.from(heroLines, {
          yPercent: 110, duration: 0.72, stagger: 0.09, ease: "power3.out", clearProps: "transform",
        });
      }

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 22,
          opacity: 0.5,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
        gsap.from(group.children, {
          y: 24,
          opacity: 0.45,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: group, start: "top 91%", once: true },
        });
      });
    });

    media.add("(prefers-reduced-motion: no-preference) and (min-width: 801px) and (pointer: fine)", () => {
      const lenis = new Lenis({ lerp: 0.12, anchors: true, stopInertiaOnNavigate: true });
      const update = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(update);

      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, [rootRef]);
}
