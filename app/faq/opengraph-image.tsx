import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Helioforge FAQ";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "FAQ", title: "Questions merchants ask us." });
}
