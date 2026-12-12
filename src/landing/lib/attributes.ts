import type { InputHTMLAttributes } from "react";
import type { ImageProps } from "next/image";

export const aboutHeading = "rjb-about-heading";
export const servicesHeading = "rjb-services-heading";
export const projectsHeading = "rjb-projects-heading";
export const projectRail = "rjb-project-rail";
export const contactHeading = "rjb-contact-title";
export const consultationHeading = "rjb-consultation-title";
export const forgeHeading = "forge-heading";
export const inspectionId = "forge-inspection";
export const serviceRadio = "forge-service";
export const politeLiveRegion = { "aria-live": "polite", "aria-atomic": true } as const;
export const postMethod = "post";
export const contactFields = {
  name: { name: "name", autoComplete: "name", maxLength: 80, required: true, pattern: ".*\\S.*" },
  motor: { name: "motor", maxLength: 80, required: true, pattern: ".*\\S.*" },
  service: "service",
  detail: "detail",
} satisfies {
  name: InputHTMLAttributes<HTMLInputElement>;
  motor: InputHTMLAttributes<HTMLInputElement>;
  service: string;
  detail: string;
};

export function footerItemHref(icon: string | undefined, href: string, whatsapp: string) {
  return icon === "whatsapp" ? whatsapp : href || icon || "";
}

export function isFooterLink(href: string) {
  return /^(\/|#|https?:\/\/|mailto:|tel:)/i.test(href);
}

export const navHref = (id: string) => `#${id}`;

export const whatsappKey = "extra.whatsapp_number";
export const consultationTopicKey = "extra.consultation_topic";

export const formatWhatsAppNumber = (href: string) => {
  if (!href) return "";
  const number = new URL(href).pathname.slice(1);
  return number.startsWith("62")
    ? number.replace(/^62/, "0").replace(/^(\d{4})(\d{4})(\d{3,4})$/, "$1 $2 $3")
    : `+${number}`;
};

export const serviceTitle = (item: { title?: string }) => item.title ?? "";

export const secondWordmark = "extra.wordmark_second";
export const navigationLabelKey = "extra.navigation_label";
export const galleryLabelKey = "extra.gallery_label";
export const consultationLabelKey = "extra.consultation_label";
export type LandingImageProps = Omit<ImageProps, "src"> & { src?: string | null };
export const aboutSizes = {
  paired: "(min-width: 1680px) 440px, (min-width: 800px) 29vw, (min-width: 540px) 34vw, 100vw",
  single: "(min-width: 1680px) 440px, (min-width: 800px) 29vw, 100vw",
};
