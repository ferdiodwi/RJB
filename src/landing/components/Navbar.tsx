"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { imagePath } from "../lib/bind";
import { navItemHref, readNavbarMeta, sortedItems, type SectionComponentProps } from "../lib/helpers";

export function Navbar({ block }: SectionComponentProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const meta = readNavbarMeta(block);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <header className="garage-header">
      <div className="workshop-wrap nav-inner">
        <a href={meta.homeHref} onClick={() => setOpen(false)}><Image src={imagePath(block)} width={114} height={49} alt={meta.logoAlt} /></a>
        <nav aria-label={meta.navAria} id={meta.drawerId} className={open ? "garage-nav is-open" : "garage-nav"}>
          {sortedItems(block.items).filter(item => ![meta.homeHref, "#kontak"].includes(navItemHref(item))).map(item =>
            <a key={item.order} href={navItemHref(item)} onClick={() => setOpen(false)}>{item.title}</a>)}
        </nav>
        <div className="nav-actions">
          <a className="contact-link" href={meta.whatsappHref || "#kontak"} onClick={() => setOpen(false)}>{meta.whatsappHref ? "Konsultasi" : "Kontak"} <ArrowUpRight size={16} /></a>
          <button ref={trigger} type="button" aria-label={open ? meta.closeAria : meta.openAria} aria-expanded={open} aria-controls={meta.drawerId} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
