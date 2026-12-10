"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { arrangeMarkerWords, MarkerWordmark } from "../ui/MarkerWordmark";

export function FooterWordmark({ firstLine, secondLine }: { firstLine: string; secondLine: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [draw, setDraw] = useState(false);
  const layout = useMemo(
    () => arrangeMarkerWords([firstLine, secondLine]),
    [firstLine, secondLine],
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setDraw(true);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  if (!layout) return <p className="footer-marker-fallback">{firstLine}<br />{secondLine}</p>;

  return (
    <MarkerWordmark
      drawing={layout}
      className="footer-marker"
      label={[firstLine, secondLine].filter(Boolean).join(" ")}
      svgRef={svgRef}
      draw={draw}
    />
  );
}
