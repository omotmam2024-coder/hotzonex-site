import type { StaticImageData } from "next/image";

import { officeAlt, officeImages, type OfficeImage } from "@/lib/office-images";
import { photoAlt, photos, type Photo } from "@/lib/photos";

/** Any picture a page or config entry can name: an illustrative photo or an office crop. */
export type SiteImage = Photo | OfficeImage;

const all: Record<SiteImage, StaticImageData> = { ...photos, ...officeImages };
const alts: Record<SiteImage, string> = { ...photoAlt, ...officeAlt };

export function siteImage(name: SiteImage) {
  return { src: all[name], alt: alts[name] };
}
