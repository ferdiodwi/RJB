import { contactFields } from "./attributes";
import { readPath } from "./bind";
import type { LandingBlock } from "./helpers";

export function contactMessage(form: FormData, block: LandingBlock) {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const detail = read(contactFields.detail);
  return [
    read(contactFields.service),
    "",
    `${readPath(block, "extra.name_label")}: ${read(contactFields.name.name ?? "")}`,
    `${readPath(block, "extra.motor_label")}: ${read(contactFields.motor.name ?? "")}`,
    ...(detail ? [`${readPath(block, "extra.detail_label")}: ${detail}`] : []),
  ].join("\n");
}
