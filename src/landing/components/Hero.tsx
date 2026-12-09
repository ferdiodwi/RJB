import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { bind, imagePath } from "../lib/bind";
import { isMainBlock, readHeroMeta, type SectionComponentProps } from "../lib/helpers";

export function Hero({ block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;
  const meta = readHeroMeta(block);
  return (
    <section id={meta.sectionId} className="workshop-cover">
      <div className="cover-inner">
        <div className="cover-copy">
          <h1>{block.title}<br /><em>{block.subtitle}</em></h1>
          <p>{block.description}</p>
          <a className="workshop-button" href="#layanan">{bind(block, "extra.primary_cta_label")} <ArrowDown size={17} /></a>
        </div>
        <figure className="cover-photo">
          <Image src={imagePath(block)} alt={meta.imageAlt} fill preload sizes="(min-width: 801px) 57vw, 100vw" />
          <figcaption><a href={meta.secondaryHref}>{bind(block, "extra.secondary_cta_label")} <ArrowUpRight size={16} /></a></figcaption>
        </figure>
      </div>
    </section>
  );
}
