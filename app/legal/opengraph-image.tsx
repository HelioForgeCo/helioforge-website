import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Helioforge policies";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Legal", title: "Our policies, in plain English." });
}
