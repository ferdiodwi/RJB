import { ArrowUpRight } from "lucide-react";
import { readNavbarMeta, type SectionComponentProps } from "../lib/helpers";

export function Navbar({ block }: SectionComponentProps) {
  const { contactLabel, whatsappHref } = readNavbarMeta(block);
  if (!whatsappHref) return null;

  return (
    <nav className="garage-header" aria-label="Navigasi utama">
      <a className="contact-link" href={whatsappHref} aria-label={`${contactLabel} via WhatsApp`}>
        {contactLabel}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </nav>
  );
}
