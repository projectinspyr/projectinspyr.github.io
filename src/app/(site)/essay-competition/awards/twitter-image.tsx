import { essayAwards } from "@content/essay-pages";
import { renderOg, ogContentType, ogSize } from "@/lib/og";

export const alt = "The Project INSPYR essay competition awards.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ title: essayAwards.meta.ogTitle, eyebrow: "Essay competition" });
}
