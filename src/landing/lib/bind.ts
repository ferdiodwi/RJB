export function readPath(source: unknown, path: string): string {
  if (!source || typeof source !== "object") return "";
  const parts = path.split(".");
  let cursor: unknown = source;
  for (const part of parts) {
    if (!cursor || typeof cursor !== "object") return "";
    cursor = (cursor as Record<string, unknown>)[part];
  }
  if (typeof cursor === "string") return cursor;
  if (typeof cursor === "number" && Number.isFinite(cursor)) return String(cursor);
  return "";
}

/** Local dev pass-through matching CMS-SITE rewrite-bind slot signatures. */
export function bind(source: unknown, path: string): string {
  return readPath(source, path);
}

export function assetPath(path: string | null | undefined): string {
  if (!path) return "";
  return path.startsWith("assets/") ? "/" + path : path;
}

export const imageAlt = (source: unknown) => readPath(source, "extra.image_alt");
export const hasImage = (source: unknown) => Boolean(readPath(source, "image_url"));
export const hasLocation = (source: unknown) => Boolean(readPath(source, "extra.location_label"));
export const hasDescription = (source: unknown) => Boolean(readPath(source, "description"));
export const imagePosition = (source: unknown) => readPath(source, "extra.image_position") || undefined;
export const hasDetailImage = (source: unknown) => Boolean(readPath(source, "extra.detail_image_url"));
export const detailImageAlt = (source: unknown) => readPath(source, "extra.detail_image_alt");
