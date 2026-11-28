import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Helioforge — free online stores for Pakistani merchants";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Ecommerce for Pakistan",
    title: "Launch your store free. Pay only when orders are delivered and paid.",
  });
}
