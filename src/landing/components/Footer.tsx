"use client";

import Image from "next/image";
import { bind, imagePath } from "../lib/bind";
import {
  ariaLabelAttr,
  childBlocks,
  externalLinkAttrs,
  isMainBlock,
  readExternalHref,
  readFooterMeta,
  readLinkHref,
  readSocialAria,
  sortedItems,
  type SectionComponentProps,
} from "../lib/helpers";
import { ContactGlyph, SocialGlyph } from "../ui/WorkshopIcons";

export function Footer({ section, block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;

  const meta = readFooterMeta(block);
  const groups = childBlocks(section);
  const navGroup = groups[0];
  const contactGroup = groups[1];
  const locationGroup = groups[2];
  const socialGroup = groups[3];

  const navItems = sortedItems(navGroup?.items);
  const contactItems = sortedItems(contactGroup?.items);
  const locationItems = sortedItems(locationGroup?.items);
  const socialItems = sortedItems(socialGroup?.items);

  return (
    <footer className="mt-auto bg-[#20211E] py-9 text-[#F4F2EE]">
      <div className={groups.length > 1 ? "workshop-wrap grid gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-12" : "workshop-wrap footer-nav"}>
        <div className="space-y-3 lg:col-span-3">
          <a href={meta.homeHref} className="inline-flex min-h-[44px] items-center">
            <Image
              src={imagePath(block)}
              alt={meta.logoAlt}
              width={128}
              height={55}
              className="h-14 w-auto object-contain"
            />
          </a>
        </div>

        {navGroup ? (
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-sm font-bold text-[#F4F2EE]">
              {bind(navGroup, "title")}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#B4B8C0] sm:grid-cols-1">
              {navItems.map((item, idx) => (
                <li key={idx}>
                  <a
                    href={readLinkHref(item)}
                    className="inline-flex min-h-[36px] items-center transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>{bind(item, "title")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {contactGroup ? (
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-sm font-bold text-[#F4F2EE]">
              {bind(contactGroup, "title")}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#B4B8C0]">
              {contactItems.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <ContactGlyph item={item} className="h-4 w-4 shrink-0 text-[#B4B8C0]" />
                  <span>{bind(item, "title")}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {locationGroup ? (
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-sm font-bold text-[#F4F2EE]">
              {bind(locationGroup, "title")}
            </h3>
            <ul className="space-y-2.5 text-xs text-[#B4B8C0]">
              {locationItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ContactGlyph item={item} className="mt-0.5 h-4 w-4 shrink-0 text-[#B4B8C0]" />
                  <span>{bind(item, "title")}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {socialGroup ? (
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-sm font-bold text-[#F4F2EE]">
              {bind(socialGroup, "title")}
            </h3>
            <div className="flex items-center gap-2.5">
              {socialItems.map((item, idx) => (
                <a
                  key={idx}
                  href={readExternalHref(item)}
                  {...externalLinkAttrs()}
                  {...ariaLabelAttr(readSocialAria(item))}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F4F2EE] transition-colors hover:border-[#C23D0A] hover:bg-[#C23D0A]"
                >
                  <SocialGlyph item={item} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <p className="workshop-wrap mt-6 text-xs text-[#B4B8C0]">
        {bind(block, "subtitle")}
      </p>
    </footer>
  );
}
