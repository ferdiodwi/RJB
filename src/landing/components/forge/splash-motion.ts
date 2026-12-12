import { useEffect, useRef, useState, type CSSProperties } from "react";

const splashQuery = "(prefers-reduced-motion: no-preference)";
const firstStrike = 0.3;
const strikeEvery = 0.17;
const flight = 0.85;

export function useForgeSplash(name: string, onOpen: () => void) {
  const letters = Array.from(name);
  const handoffAt = firstStrike + (letters.length - 1) * strikeEvery + 0.63;
  const wordRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<"waiting" | "forge" | "handoff" | "skip" | "done">("waiting");

  useEffect(() => {
    const media = window.matchMedia(splashQuery);
    const word = wordRef.current;
    const overlay = overlayRef.current;
    const skip = skipRef.current;
    const hero = overlay?.closest<HTMLElement>(".forge-root");
    const logo = hero?.querySelector<HTMLElement>(".forge-nav-brand");
    const logoWord = logo?.querySelector(".forge-nav-word");
    let timer = 0;
    let endTimer = 0;
    let flightAnimation: Animation | undefined;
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
        flightAnimation = word.animate([
          { transform: "translate(0, 0) scale(1)" },
          { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.height / from.height})` },
        ], { duration: flight * 1000, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "forwards" });
        endTimer = window.setTimeout(finish, flight * 1000);
      } else {
        setStage("skip");
        endTimer = window.setTimeout(finish, 220);
      }
    };

    const handleSkip = () => {
      open(false);
      const focusTarget = logoIsVisible(logoWord?.getBoundingClientRect()) ? logo : hero;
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
      flightAnimation?.cancel();
      skip?.removeEventListener("click", handleSkip);
      window.removeEventListener("keydown", handleKey);
      media.removeEventListener("change", handleMedia);
    };
  }, [handoffAt, onOpen]);

  return { letters, overlayRef, skipRef, stage, wordRef };
}

export const showsSparks = (stage: ReturnType<typeof useForgeSplash>["stage"]) =>
  stage === "forge" || stage === "handoff";

export const splashDone = (stage: ReturnType<typeof useForgeSplash>["stage"]) => stage === "done";
export const strikeStyle = (index: number) => ({ "--strike": `${firstStrike + index * strikeEvery}s` }) as CSSProperties;
export const sparkStyle = (index: number, spark: number) => ({
  "--spark-x": `${(spark - 3) * (18 + index % 3 * 4)}px`,
  "--spark-y": `${-25 - ((index * 17 + spark * 23) % 68)}px`,
  "--spark-delay": `${firstStrike + index * strikeEvery + 0.14}s`,
  "--spark-duration": `${0.54 + spark * 0.035}s`,
}) as CSSProperties;
