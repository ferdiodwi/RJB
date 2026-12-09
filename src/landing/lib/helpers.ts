import type { SVGProps } from "react";
import { tr, type Locale } from "./i18n";

export type { Locale };

export type LandingItem = {
  id?: string;
  title?: string;
  description?: string;
  icon?: string;
  image_url?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
};

export type LandingBlock = {
  id?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  image_url?: string | null;
  icon?: string;
  order?: number;
  extra?: Record<string, unknown> | null;
  items?: LandingItem[];
};

export type LandingSection = {
  id?: string;
  type?: string;
  order?: number;
  is_active?: boolean;
  blocks?: LandingBlock[];
};

export type LandingPage = {
  id?: string;
  title?: string;
  slug?: string;
  order?: number;
  is_home?: boolean;
  sections?: LandingSection[];
};

export type LandingPayload = {
  name?: string;
  slug?: string;
  description?: string;
  preview_image_url?: string | null;
  category?: string;
  pages?: LandingPage[];
};

export type SectionComponentProps = {
  section?: LandingSection;
  block: LandingBlock;
};

function strVal(obj: Record<string, unknown> | null | undefined, key: string, fallback = ""): string {
  if (!obj) return fallback;
  const val = obj[key];
  return typeof val === "string" ? val : fallback;
}

export function sortedItems(items: LandingItem[] = []): LandingItem[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function sortedBlocks(blocks: LandingBlock[] = []): LandingBlock[] {
  return [...blocks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function isMainBlock(block: LandingBlock | undefined): boolean {
  return (block?.order ?? 0) === 0;
}

export function childBlocks(section: LandingSection | undefined): LandingBlock[] {
  return sortedBlocks(section?.blocks).filter((b) => (b.order ?? 0) > 0);
}

export function blockRenderKey(pageIdx: number, sectionIdx: number, blockIdx: number): string {
  return `p${pageIdx}-s${sectionIdx}-b${blockIdx}`;
}

export function sanitizePhone(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  return digits;
}

export function buildServiceWhatsAppUrl(phone: string, topic: string): string {
  const number = sanitizePhone(phone || process.env.NEXT_PUBLIC_WORKSHOP_WHATSAPP || "");
  if (!number) return "";
  const text = `Halo Garasi RJB! Saya mau konsultasi / booking: ${topic}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function navItemHref(item: LandingItem): string {
  const raw = (item.icon ?? "").trim();
  return raw || "#layanan";
}

export function navLinkClass(isActive: boolean): string {
  return isActive
    ? "inline-flex min-h-[44px] items-center border-b-2 border-[#C23D0A] px-1 text-[15px] font-semibold text-[#181A1F] transition-colors"
    : "inline-flex min-h-[44px] items-center border-b-2 border-transparent px-1 text-[15px] font-medium text-[#4B4E57] transition-colors hover:text-[#181A1F]";
}

export function brandLogoClasses(dark: boolean) {
  return {
    topClass: dark
      ? "font-display text-sm font-extrabold italic tracking-wider uppercase text-[#D94B14]"
      : "font-display text-sm font-extrabold italic tracking-wider uppercase text-[#C23D0A]",
    mainClass: dark
      ? "font-display text-2xl font-extrabold italic tracking-tight uppercase text-[#F4F2EE]"
      : "font-display text-2xl font-extrabold italic tracking-tight uppercase text-[#181A1F]",
    taglineClass: dark
      ? "text-[9.5px] font-medium italic tracking-wide text-[#B4B8C0]"
      : "text-[9.5px] font-medium italic tracking-wide text-[#4B4E57]",
    chevronFill: dark ? "#F4F2EE" : "#181A1F",
  };
}

export function glyphFlagsFromKey(raw?: string) {
  const kind = (raw ?? "").trim().toLowerCase();
  return {
    isCalendar: kind === "calendar",
    isBike: kind === "bike",
    isFlag: kind === "flag",
    isEngine: kind === "engine",
    isEcu: kind === "ecu",
    isPiston: kind === "piston",
    isDyno: kind === "dyno",
    isRacing: kind === "racing",
    isMail: kind === "mail",
    isClock: kind === "clock",
    isPin: kind === "pin",
    isTikTok: kind === "tiktok",
    isYouTube: kind === "youtube",
  };
}

export function glyphFlagsFromItem(item?: LandingItem) {
  return glyphFlagsFromKey(item?.icon);
}

export function glyphFlagsFromBlock(block?: LandingBlock) {
  return glyphFlagsFromKey(block?.icon);
}

export function readNavbarMeta(block: LandingBlock, locale: Locale = "id") {
  const ex = block.extra;
  const phone = strVal(ex, "whatsapp_number");
  const topic = strVal(ex, "cta_prefill", "Konsultasi Servis & Modifikasi");
  return {
    homeHref: strVal(ex, "home_href", "#top"),
    activeHref: strVal(ex, "active_href", "#top"),
    logoAlt: strVal(ex, "logo_alt", "Logo Garasi RJB"),
    whatsappHref: buildServiceWhatsAppUrl(phone, topic),
    openAria: tr(strVal(ex, "menu_open_aria", "Buka menu navigasi"), locale),
    closeAria: tr(strVal(ex, "menu_close_aria", "Tutup menu navigasi"), locale),
    navAria: locale === "en" ? "Primary navigation" : "Navigasi utama",
    drawerId: "mobile-nav-drawer",
  };
}

export function readHeroMeta(block: LandingBlock) {
  const ex = block.extra;
  const phone = strVal(ex, "whatsapp_number");
  const topic = strVal(ex, "cta_prefill", "Konsultasi Performa & Modifikasi Motor");
  return {
    sectionId: strVal(ex, "section_id", "top"),
    whatsappHref: buildServiceWhatsAppUrl(phone, topic),
    secondaryHref: strVal(ex, "secondary_cta_href", "#project"),
    imageAlt: strVal(ex, "image_alt", "Garasi RJB Motorcycle Performance Workshop"),
  };
}

export function readServicesMeta(block: LandingBlock) {
  const ex = block.extra;
  const phone = strVal(ex, "whatsapp_number");
  return {
    sectionId: strVal(ex, "section_id", "layanan"),
    whatsappPhone: phone,
    closeAria: strVal(ex, "close_aria", "Tutup detail layanan"),
    modalHeadingId: "service-modal-title",
  };
}

export function readServiceCardMeta(card: LandingBlock, configBlock: LandingBlock, index: number) {
  const phone = strVal(configBlock.extra, "whatsapp_number");
  const title = typeof card.title === "string" ? card.title : "Layanan Bengkel";
  return {
    iconKey: typeof card.icon === "string" ? card.icon : "wrench",
    whatsappHref: buildServiceWhatsAppUrl(phone, title),
    cardAria: `Lihat detail layanan ${title}`,
    indexNum: index,
  };
}

export function readProjectsMeta(block: LandingBlock) {
  const ex = block.extra;
  const phone = strVal(ex, "whatsapp_number");
  return {
    sectionId: strVal(ex, "section_id", "project"),
    whatsappPhone: phone,
    closeAria: strVal(ex, "close_aria", "Tutup detail project"),
    modalHeadingId: "project-modal-title",
  };
}

export function readProjectCardMeta(card: LandingBlock, configBlock: LandingBlock) {
  const phone = strVal(configBlock.extra, "whatsapp_number");
  const title = typeof card.title === "string" ? card.title : "Project Build";
  return {
    whatsappHref: buildServiceWhatsAppUrl(phone, `Build serupa ${title}`),
    imageAlt: strVal(card.extra, "image_alt", title),
    cardAria: `Lihat spek project ${title}`,
  };
}

export function readAboutMeta(block: LandingBlock) {
  const ex = block.extra;
  return {
    sectionId: strVal(ex, "section_id", "tentang"),
    imageAlt: strVal(ex, "image_alt", "Teknisi Garasi RJB melakukan dyno tuning"),
  };
}

export function readTestimonialsMeta(block: LandingBlock) {
  const ex = block.extra;
  return {
    sectionId: strVal(ex, "section_id", "testimoni"),
  };
}

export function readTestimonialCardMeta(card: LandingBlock) {
  const rawName = typeof card.title === "string" ? card.title.trim() : "Pelanggan";
  const parts = rawName.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase()
      : rawName.slice(0, 2).toUpperCase();
  return {
    initials,
    stars: [0, 1, 2, 3, 4],
  };
}

export function readOrderCtaMeta(block: LandingBlock) {
  const ex = block.extra;
  const phone = strVal(ex, "whatsapp_number");
  const topic = strVal(ex, "cta_prefill", "Konsultasi Upgrade Performa Motor");
  return {
    sectionId: strVal(ex, "section_id", "kontak"),
    whatsappHref: buildServiceWhatsAppUrl(phone, topic),
    imageAlt: strVal(ex, "image_alt", "Lintasan aspal sirkuit balap"),
  };
}

export function readFooterMeta(block: LandingBlock) {
  const ex = block.extra;
  return {
    homeHref: strVal(ex, "home_href", "#top"),
    logoAlt: strVal(ex, "logo_alt", "Logo Garasi RJB"),
  };
}

export function readLinkHref(item: LandingItem): string {
  const raw = strVal(item.extra, "href", "") || (item.icon ?? "").trim();
  return raw || "#top";
}

export function readExternalHref(item: LandingItem): string {
  const raw = strVal(item.extra, "href", "");
  return raw || "https://instagram.com";
}

export function readSocialAria(item: LandingItem): string {
  const label = typeof item.title === "string" && item.title.trim() ? item.title.trim() : "Sosial Media";
  return `Ikuti Garasi RJB di ${label}`;
}

export function attachWindowScroll(threshold: number, onChange: (scrolled: boolean) => void): () => void {
  const onScroll = () => onChange(window.scrollY > threshold);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

export function attachEscapeKey(onEscape: () => void): () => void {
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") onEscape();
  };
  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
}

export function navHeaderClass(scrolled: boolean): string {
  return scrolled
    ? "sticky top-0 z-50 border-b border-[#DED9D0] bg-[#FFFFFF]/95 shadow-xs backdrop-blur-sm transition-all"
    : "sticky top-0 z-50 border-b border-[#DED9D0]/80 bg-[#FFFFFF]/95 transition-all";
}

export function mobileDrawerClass(open: boolean): string {
  return open ? "border-t border-[#DED9D0] bg-[#FFFFFF] lg:hidden" : "hidden";
}

export function externalLinkAttrs() {
  return {
    target: "_blank" as const,
    rel: "noopener noreferrer",
  };
}

export function imgHeroPerfProps() {
  return {
    loading: "eager" as const,
    decoding: "async" as const,
    fetchPriority: "high" as const,
  };
}

export function imgLazyProps() {
  return {
    loading: "lazy" as const,
    decoding: "async" as const,
  };
}

export function ariaLabelAttr(label: string) {
  return { "aria-label": label };
}

export function dialogA11yProps(labelledById: string) {
  return {
    role: "dialog" as const,
    "aria-modal": true as const,
    "aria-labelledby": labelledById,
  };
}

export function svgRoundStrokeProps(): SVGProps<SVGSVGElement> {
  return {
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
}

export function stopClickPropagation(event: { stopPropagation: () => void }) {
  event.stopPropagation();
}
