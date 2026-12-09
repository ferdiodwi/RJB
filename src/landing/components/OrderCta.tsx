import { ArrowUpRight } from "lucide-react";
import { bind } from "../lib/bind";
import { isMainBlock, readOrderCtaMeta, type SectionComponentProps } from "../lib/helpers";

export function OrderCta({ block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;
  const meta = readOrderCtaMeta(block);
  return (
    <section id={meta.sectionId} className="contact-strip">
      <div className="workshop-wrap contact-inner">
        <h2>{block.title}</h2>
        <div>{meta.whatsappHref ? <><p>{block.description}</p><a className="workshop-button" href={meta.whatsappHref}>{bind(block, "extra.cta_label")} <ArrowUpRight size={18} /></a></> : <p>{bind(block,"extra.unavailable_label")}</p>}</div>
      </div>
    </section>
  );
}
