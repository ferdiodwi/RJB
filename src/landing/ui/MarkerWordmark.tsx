import type { CSSProperties, RefObject } from "react";
import {
  markerLetterStyle, markerLetterTransform, markerOutline, markerRole, markerScale, markerStroke,
  markerStrokeStyle, strokeWidth, useMarkerMotion, type MarkerDrawing,
} from "./marker-motion";

export function MarkerWordmark({
  drawing,
  className,
  label,
  svgRef,
  draw,
}: {
  drawing: MarkerDrawing;
  className: string;
  label?: string;
  svgRef?: RefObject<SVGSVGElement | null>;
  draw?: boolean;
}) {
  const markerRef = useMarkerMotion(drawing, svgRef);

  return (
    <svg ref={markerRef} className={className} viewBox={drawing.viewBox}
      role={label ? markerRole : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      data-draw={draw || undefined} fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap={markerStroke} strokeLinejoin={markerStroke}>
      {drawing.letters.map((letter) => (
        <g key={letter.order} transform={markerLetterTransform(letter)}
          style={markerLetterStyle(letter.order) as CSSProperties}>
          <g data-marker-letter={letter.order}>
            <g transform={markerScale(letter.scale)}>
              {letter.strokes.map((d, index) => (
                <path key={index} d={d} pathLength={1} stroke={markerOutline} strokeWidth={strokeWidth + 16}
                  style={markerStrokeStyle(index) as CSSProperties} />
              ))}
              {letter.strokes.map((d, index) => (
                <path key={d} d={d} pathLength={1} style={markerStrokeStyle(index) as CSSProperties} />
              ))}
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
