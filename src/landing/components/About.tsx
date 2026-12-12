import { bind, detailImageAlt, hasDetailImage, hasImage, hasLocation, imageAlt } from "../lib/bind";
import { aboutHeading, aboutSizes } from "../lib/attributes";
import type { SectionComponentProps } from "../lib/helpers";
import { LandingImage } from "../ui/LandingImage";
import "./about.css";

export function About({ block }: SectionComponentProps) {
  const hasWorkshopPhoto = hasDetailImage(block);
  return (
    <section id="tentang" className="rjb-about" aria-labelledby={aboutHeading}>
      <div className="forge-container rjb-about-grid">
        <header className="rjb-about-intro" data-reveal>
          <h2 id={aboutHeading}>{bind(block, "title")}</h2>
          <div className="rjb-about-summary">
            <p>{bind(block, "description")}</p>
            {hasLocation(block) && (
              <dl className="rjb-about-location">
                <dt>{bind(block, "extra.location_title")}</dt>
                <dd>{bind(block, "extra.location_label")}</dd>
              </dl>
            )}
          </div>
        </header>

        {hasImage(block) && (
          <div className="rjb-about-image rjb-about-image-detail" data-reveal>
            <LandingImage
              src={bind(block, "image_url")}
              alt={imageAlt(block)}
              fill
              sizes={hasWorkshopPhoto ? aboutSizes.paired : aboutSizes.single}
            />
          </div>
        )}
        {hasWorkshopPhoto && (
          <div className="rjb-about-image rjb-about-image-workshop" data-reveal>
            <LandingImage src={bind(block, "extra.detail_image_url")} alt={detailImageAlt(block)}
              fill sizes="(min-width: 1680px) 985px, (min-width: 800px) 63vw, (min-width: 540px) 55vw, 100vw" />
          </div>
        )}
      </div>
    </section>
  );
}
