import Image from "next/image";
import { assetPath } from "../lib/bind";

import type { LandingImageProps } from "../lib/attributes";

export function LandingImage({ src, alt, ...props }: LandingImageProps) {
  const url = assetPath(src);
  if (!url) return null;
  return <Image src={url} alt={alt} {...props} />;
}
