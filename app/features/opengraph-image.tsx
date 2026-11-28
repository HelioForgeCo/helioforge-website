import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Helioforge features";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Features",
    title: "Storefronts, COD, bank and QR payments, orders and SEO in one console.",
  });
}
