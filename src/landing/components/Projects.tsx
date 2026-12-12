"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { bind, hasImage, imageAlt, imagePosition, readPath } from "../lib/bind";
import { childBlocks, isMainBlock, type SectionComponentProps } from "../lib/helpers";
import { galleryLabelKey, projectRail, projectsHeading } from "../lib/attributes";
import { useProjectRail } from "../lib/project-rail";
import { LandingImage } from "../ui/LandingImage";
import "./projects.css";

export function Projects({ section, block }: SectionComponentProps) {
  const projects = childBlocks(section);
  const { scroller, edges, move, startDrag, dragRail, stopDrag } = useProjectRail(projects.length);

  if (!isMainBlock(block) || !projects.length) return null;

  return (
    <section id="galeri" className="rjb-projects" aria-labelledby={projectsHeading}>
      <div className="forge-container">
        <header className="rjb-projects-heading">
          <h2 id={projectsHeading}>{bind(block, "title")}</h2>
          <p>{bind(block, "description")}</p>
        </header>

        <div className="rjb-project-viewport">
          {projects.length > 1 && (
            <>
              <button type="button" className="rjb-project-arrow rjb-project-prev"
                aria-controls={projectRail} aria-disabled={edges.start}
                onClick={() => { if (!edges.start) move(-1); }}>
                <span className="sr-only">{bind(block, "extra.previous_label")}</span>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="rjb-project-arrow rjb-project-next"
                aria-controls={projectRail} aria-disabled={edges.end}
                onClick={() => { if (!edges.end) move(1); }}>
                <span className="sr-only">{bind(block, "extra.next_label")}</span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </>
          )}

          <ul id={projectRail} className="rjb-project-rail" ref={scroller}
            tabIndex={0} aria-label={readPath(block, galleryLabelKey)} data-lenis-prevent-horizontal
            onPointerDown={startDrag}
            onPointerMove={dragRail}
            onPointerUp={stopDrag}
            onPointerCancel={stopDrag}
            onLostPointerCapture={stopDrag}>
            {projects.map((project) => {
              return (
                <li key={project.id ?? project.order} className="rjb-project-card">
                  {hasImage(project) && (
                    <div className="rjb-project-image">
                      <LandingImage src={bind(project, "image_url")} alt={imageAlt(project)} fill draggable={false}
                        style={{ objectPosition: imagePosition(project) }}
                        sizes="(min-width: 1650px) 575px, (min-width: 900px) 36vw, (min-width: 640px) 54vw, 80vw" />
                    </div>
                  )}
                  <div className="rjb-project-card-copy">
                    <span className="rjb-project-type">{bind(project, "subtitle")}</span>
                    <h3>{bind(project, "title")}</h3>
                    <p>{bind(project, "description")}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
