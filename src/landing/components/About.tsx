import Image from "next/image";
import { bind, imagePath } from "../lib/bind";
import type { SectionComponentProps } from "../lib/helpers";
import "./about.css";

export function About({ block }: SectionComponentProps) {
  const photo = imagePath(block);
  const workshopPhoto = bind(block, "extra.detail_image_url");
  const location = bind(block, "extra.location_label");

  return (
    <section id="tentang" className="rjb-about" aria-labelledby="rjb-about-heading">
      <div className="forge-container rjb-about-grid">
        <header className="rjb-about-intro" data-reveal>
          <h2 id="rjb-about-heading">{block.title}</h2>
          <div className="rjb-about-summary">
            <p>{block.description}</p>
            {location && (
              <dl className="rjb-about-location">
                <dt>Lokasi bengkel</dt>
                <dd>{location}</dd>
              </dl>
            )}
          </div>
        </header>

        {photo && (
          <div className="rjb-about-image rjb-about-image-detail" data-reveal>
            <Image
              src={photo}
              alt={bind(block, "extra.image_alt")}
              fill
              sizes="(min-width: 1680px) 440px, (min-width: 800px) 29vw, (min-width: 540px) 34vw, 100vw"
            />
          </div>
        )}

        {workshopPhoto && (
          <div className="rjb-about-image rjb-about-image-workshop" data-reveal>
            <Image
              src={workshopPhoto}
              alt={bind(block, "extra.detail_image_alt")}
              fill
              sizes="(min-width: 1680px) 985px, (min-width: 800px) 63vw, (min-width: 540px) 55vw, 100vw"
            />
          </div>
        )}
      </div>
    </section>
  );
}
