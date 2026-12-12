import { ArrowUp } from "lucide-react";
import { consultationTopicKey, isFooterLink, navigationLabelKey, secondWordmark, whatsappKey } from "../lib/attributes";
import { bind, hasDescription, readPath } from "../lib/bind";
import { FooterWordmark } from "./FooterWordmark";
import {
  buildServiceWhatsAppUrl, childBlocks, isMainBlock, readFooterHref, sortedItems, type SectionComponentProps,
} from "../lib/helpers";

function FooterGroup({ block, whatsappHref }: SectionComponentProps & { whatsappHref: string }) {
  const items = sortedItems(block.items);

  return (
    <div>
      <h2>{bind(block, "title")}</h2>
      <ul>
        {items.map((item) => {
          const href = readFooterHref(item, whatsappHref);
          return (
            <li key={item.order}>
              {isFooterLink(href) ? (
                <a className="footer-link" href={href}>{bind(item, "title")}</a>
              ) : (
                <span className="footer-info">{bind(item, "title")}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer({ section, block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;
  const whatsappHref = buildServiceWhatsAppUrl(readPath(block, whatsappKey), readPath(block, consultationTopicKey));
  const groups = childBlocks(section);

  return (
    <footer id="footer" className="garage-footer">
      <div className="forge-container">
        <FooterWordmark firstLine={bind(block, "extra.wordmark")} secondLine={readPath(block, secondWordmark)} />

        <div className="footer-overview">
          <div className="footer-brand">
            <a href="#top" className="footer-brand-name">{bind(block, "title")}<span aria-hidden="true">.</span></a>
            {hasDescription(block) && <p>{bind(block, "description")}</p>}
          </div>

          <nav className="footer-nav" aria-label={readPath(block, navigationLabelKey)} data-reveal-group>
            {groups.map((group) => (
              <FooterGroup key={group.order} section={section} block={group} whatsappHref={whatsappHref} />
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <a className="footer-link footer-back-top" href="#top"><ArrowUp size={14} aria-hidden="true" /> <span>{bind(block, "extra.back_to_top")}</span></a>
          <p>{bind(block, "subtitle")}</p>
        </div>
      </div>
    </footer>
  );
}
