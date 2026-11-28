import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Helioforge pricing";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Pricing",
    title: "Free to launch. 5% only on delivered and paid merchandise.",
  });
}
