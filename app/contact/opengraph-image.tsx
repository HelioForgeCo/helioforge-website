import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Contact Helioforge";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "Contact", title: "Talk to a person, not a ticket queue." });
}
