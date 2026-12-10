"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { animate, m } from "motion/react";

const splashQuery = "(prefers-reduced-motion: no-preference)";
const letters = "GARASI RJB.".split("");
const firstStrike = 0.3;
const strikeEvery = 0.17;
const flight = 0.85;
const handoffAt = firstStrike + (letters.length - 1) * strikeEvery + 0.63;

export function ForgeSplash({ onOpen }: { onOpen: () => void }) {
  const wordRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"waiting" | "forge" | "handoff" | "skip" | "done">("waiting");

  useEffect(() => {
    const media = window.matchMedia(splashQuery);
    const word = wordRef.current;
    const overlay = overlayRef.current;
    const skip = skipRef.current;
    const hero = overlay?.closest(".forge-root");
    const logo = hero?.querySelector<HTMLElement>(".forge-nav-brand");
    const logoWord = logo?.querySelector(".forge-nav-word");
    let timer = 0;
    let endTimer = 0;
    let flightAnimation: ReturnType<typeof animate> | undefined;
    let finished = false;
    let started = false;

    const finish = () => setStage("done");
    const logoIsVisible = (rect?: DOMRect) => Boolean(rect?.height && rect.top >= 0 && rect.bottom <= window.innerHeight);

    const open = (fly: boolean) => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      const from = word?.getBoundingClientRect();
      const to = logoWord?.getBoundingClientRect();
      onOpen();

      if (fly && word && from?.height && to && logoIsVisible(to)) {
        setStage("handoff");
        flightAnimation = animate(word, {
          x: [0, to.left - from.left], y: [0, to.top - from.top],
          scale: [1, to.height / from.height],
        }, { duration: flight, ease: [0.7, 0, 0.2, 1] });
        endTimer = window.setTimeout(finish, flight * 1000);
      } else {
        setStage("skip");
        endTimer = window.setTimeout(finish, 220);
      }
    };

    const handleSkip = () => {
      open(false);
      const focusTarget = logoIsVisible(logoWord?.getBoundingClientRect()) ? logo : document.getElementById("main-content");
      focusTarget?.focus({ preventScroll: true });
    };
    const handleKey = (event: KeyboardEvent) => {
      if (finished || !started) return;
      if (event.key === "Escape") handleSkip();
      if (event.key === "Tab") {
        event.preventDefault();
        skip?.focus();
      }
    };
    const handleMedia = () => {
      if (!media.matches) open(false);
    };
    const start = () => {
      const hash = window.location.hash;
      const home = !hash || hash === `#${hero?.id ?? "top"}` || hash === "#main-content";
      if (!media.matches || !home || window.scrollY > 2) {
        finished = true;
        onOpen();
        finish();
        return;
      }
      started = true;
      setStage("forge");
      timer = window.setTimeout(() => open(true), handoffAt * 1000);
    };
    const startFrame = requestAnimationFrame(start);
    skip?.addEventListener("click", handleSkip);
    window.addEventListener("keydown", handleKey);
    media.addEventListener("change", handleMedia);

    return () => {
      cancelAnimationFrame(startFrame);
      window.clearTimeout(timer);
      window.clearTimeout(endTimer);
      flightAnimation?.stop();
      skip?.removeEventListener("click", handleSkip);
      window.removeEventListener("keydown", handleKey);
      media.removeEventListener("change", handleMedia);
    };
  }, [onOpen]);

  if (stage === "done") return null;

  return (
    <div className="forge-splash" data-stage={stage} ref={overlayRef}>
      <div className="forge-splash-curtain" aria-hidden="true" />
      <div className="forge-splash-heat" aria-hidden="true" />
      <div className="forge-splash-word" ref={wordRef} aria-hidden="true">
        {letters.map((letter, index) => (
          <span className="forge-strike" key={index} style={{ "--strike": `${firstStrike + index * strikeEvery}s` } as CSSProperties}>
            <span className="forge-metal">{letter === " " ? "\u00a0" : letter}</span>
            {(stage === "forge" || stage === "handoff") && letter !== " " && Array.from({ length: 7 }, (_, spark) => (
              <m.i
                key={spark}
                initial={{ opacity: 0, x: 0, y: 0 }}
                animate={{ opacity: [0, 1, 0], x: (spark - 3) * (18 + index % 3 * 4), y: -25 - ((index * 17 + spark * 23) % 68) }}
                transition={{ delay: firstStrike + index * strikeEvery + 0.14, duration: 0.54 + spark * 0.035, ease: "easeOut" }}
              />
            ))}
          </span>
        ))}
      </div>
      <button ref={skipRef} type="button" className="forge-skip">Lewati intro</button>
    </div>
  );
}
