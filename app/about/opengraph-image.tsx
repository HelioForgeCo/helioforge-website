import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "About Helioforge";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "About", title: "Forging the tools Pakistani brands deserve." });
}
