import { Plus } from "lucide-react";
import { bind } from "../lib/bind";
import { childBlocks, isMainBlock, readServiceCardMeta, readServicesMeta, sortedItems, type SectionComponentProps } from "../lib/helpers";

export function Services({ section, block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;
  return (
    <section id={readServicesMeta(block).sectionId} className="paper-section">
      <div className="workshop-wrap service-layout">
        <div className="section-intro">
          <h2>{block.title}</h2>
          <p>{block.description}</p>
        </div>
        <div className="service-list">
          {childBlocks(section).map((card, index) => {
            const { whatsappHref } = readServiceCardMeta(card, block, index);
            return (
              <details key={card.order} name="workshop-service">
                <summary><span>{card.title}</span><Plus size={19} aria-hidden="true" /></summary>
                <div className="service-description">
                  <p>{card.description}</p>
                  <ul>{sortedItems(card.items).map(item => <li key={item.order}>{item.title}</li>)}</ul>
                  {whatsappHref && <a className="text-link" href={whatsappHref}>{bind(block, "extra.modal_cta_label")} ↗</a>}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
