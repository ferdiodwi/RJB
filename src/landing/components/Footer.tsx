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
  const sectionId = bind(block, "extra.section_id") || "kontak";
  const whatsappHref = buildServiceWhatsAppUrl(bind(block, "extra.whatsapp_number"), "Servis atau modifikasi motor");
  const phone = whatsappHref ? "+" + new URL(whatsappHref).pathname.slice(1) : "";
  const groups = childBlocks(section);

  return (
    <footer id={sectionId} className="garage-footer">
      <div className="workshop-wrap">
        <FooterWordmark firstLine={wordmark} secondLine={secondLine} />

        <div className="footer-nav" data-reveal-group>
          {groups.map((group) => (
            <nav key={group.order} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {sortedItems(group.items).map((item) => {
                  const href = item.icon === "whatsapp"
                    ? whatsappHref
                    : bind(item, "extra.href") || item.icon || "";
                  if (item.icon === "whatsapp" && !href) return null;

                  return (
                    <li key={item.order}>
                      {/^(\/|#|https?:\/\/|mailto:|tel:)/i.test(href) ? (
                        <a className="footer-link" href={href}>{item.title}</a>
                      ) : (
                        <span>{item.title}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              {phone && group.items?.some((item) => item.icon === "whatsapp") && <FooterContactTools phone={phone} />}
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <a className="footer-link footer-back-top" href="#main-content"><ArrowUp size={14} aria-hidden="true" /> Kembali ke atas</a>
          <p>{block.subtitle}</p>
        </div>
      </div>
    </footer>
  );
}
