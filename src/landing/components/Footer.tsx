import { ArrowUp } from "lucide-react";
import { bind } from "../lib/bind";
import { FooterContactTools } from "./FooterContactTools";
import { FooterWordmark } from "./FooterWordmark";
import {
  buildServiceWhatsAppUrl,
  childBlocks,
  isMainBlock,
  sortedItems,
  type SectionComponentProps,
} from "../lib/helpers";

export function Footer({ section, block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;

  const wordmark = bind(block, "extra.wordmark") || block.title || "";
  const secondLine = bind(block, "extra.wordmark_second");
  const sectionId = bind(block, "extra.section_id") || "footer";
  const whatsappHref = buildServiceWhatsAppUrl(bind(block, "extra.whatsapp_number"), "Servis atau modifikasi motor");
  const phone = whatsappHref ? "+" + new URL(whatsappHref).pathname.slice(1) : "";
  const groups = childBlocks(section);

  return (
    <footer id={sectionId} className="garage-footer">
      <div className="forge-container">
        <div className="footer-wordmark-wrap">
          <FooterWordmark firstLine={wordmark} secondLine={secondLine} />
        </div>

        <div className="footer-overview">
          <div className="footer-brand">
            <a href="#top" className="footer-brand-name">{block.title}<span aria-hidden="true">.</span></a>
            {block.description && <p>{block.description}</p>}
          </div>

          <div className="footer-nav" data-reveal-group>
            {groups.map((group) => {
              const items = sortedItems(group.items);
              const isNavigation = items.some((item) => item.icon || bind(item, "extra.href"));
              const Group = isNavigation ? "nav" : "div";

              return (
                <Group key={group.order} aria-label={isNavigation ? group.title : undefined}>
                  <h2>{group.title}</h2>
                  <ul>
                    {items.map((item) => {
                      const href = item.icon === "whatsapp"
                        ? whatsappHref
                        : bind(item, "extra.href") || item.icon || "";
                      if (item.icon === "whatsapp" && !href) return null;

                      return (
                        <li key={item.order}>
                          {/^(\/|#|https?:\/\/|mailto:|tel:)/i.test(href) ? (
                            <a className="footer-link" href={href}>{item.title}</a>
                          ) : (
                            <span className="footer-info">{item.title}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {phone && items.some((item) => item.icon === "whatsapp") && <FooterContactTools phone={phone} />}
                </Group>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom">
          <a className="footer-link footer-back-top" href="#main-content"><ArrowUp size={14} aria-hidden="true" /> Kembali ke atas</a>
          <p>{block.subtitle}</p>
        </div>
      </div>
    </footer>
  );
}
