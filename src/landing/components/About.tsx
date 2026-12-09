import Image from "next/image";
import { imagePath } from "../lib/bind";
import { isMainBlock, readAboutMeta, type SectionComponentProps } from "../lib/helpers";

export function About({ block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;
  const meta = readAboutMeta(block);
  return (
    <section id={meta.sectionId} className="paper-section">
      <div className="workshop-wrap about-layout">
        <Image src={imagePath(block)} alt={meta.imageAlt} width={1119} height={378} loading="lazy" />
        <div className="section-intro"><h2>{block.title}</h2><p>{block.description}</p></div>
      </div>
    </section>
  );
}
