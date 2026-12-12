"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MarkerWordmark } from "../ui/MarkerWordmark";
import { arrangeMarkerWords } from "../ui/marker-motion";

export function FooterWordmark({ firstLine, secondLine, ...attributes }: { firstLine?: string; secondLine: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [draw, setDraw] = useState(false);
  const layout = useMemo(
    () => arrangeMarkerWords([firstLine ?? "", secondLine]),
    [firstLine, secondLine],
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !globalThis.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setDraw(true);
      observer.disconnect();
    }, { threshold: 0.18 });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="footer-wordmark-wrap" {...attributes}>
      {layout ? (
        <MarkerWordmark
          drawing={layout}
          className="footer-marker"
          label={[firstLine, secondLine].filter(Boolean).join(" ")}
          svgRef={svgRef}
          draw={draw}
        />
      ) : (
        <p className="footer-marker-fallback">{firstLine}<br />{secondLine}</p>
      )}
    </div>
  );
}
