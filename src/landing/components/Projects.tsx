"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { bind, imagePath } from "../lib/bind";
import { childBlocks, isMainBlock, readProjectCardMeta, readProjectsMeta, sortedItems, type LandingBlock, type SectionComponentProps } from "../lib/helpers";

export function Projects({ section, block }: SectionComponentProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<LandingBlock | null>(null);
  useEffect(() => {
    if (!selected) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [selected]);

  if (!isMainBlock(block)) return null;
  const meta = readProjectsMeta(block);
  const active = selected && readProjectCardMeta(selected, block);
  return (
    <section id={meta.sectionId} className="projects-section">
      <div className="workshop-wrap">
        <h2>{block.title}</h2>
        <div className="project-spread">
          {childBlocks(section).map((card, index) => (
            <button type="button" key={card.order} onClick={() => setSelected(card)} aria-haspopup="dialog">
              <span className="project-photo"><Image src={imagePath(card)} alt={readProjectCardMeta(card, block).imageAlt} fill sizes={index === 0 ? "(min-width: 801px) 58vw, 100vw" : "(min-width: 801px) 35vw, 100vw"} /></span>
              <span className="project-caption"><span><strong>{card.title}</strong><small>{card.subtitle}</small></span><ArrowUpRight size={21} /></span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="build-dialog" aria-labelledby={meta.modalHeadingId} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {selected && active && <article>
          <button className="close-build" type="button" aria-label={meta.closeAria} onClick={() => dialog.current?.close()}><X /></button>
          <Image src={imagePath(selected)} width={670} height={340} alt={active.imageAlt} />
          <div><h3 id={meta.modalHeadingId}>{selected.title}</h3><p>{selected.description}</p>
            <ul>{sortedItems(selected.items).map(item => <li key={item.order}>{item.title}</li>)}</ul>
            {active.whatsappHref && <a className="text-link" href={active.whatsappHref}>{bind(block, "extra.modal_cta_label")} ↗</a>}
          </div>
        </article>}
      </dialog>
    </section>
  );
}
