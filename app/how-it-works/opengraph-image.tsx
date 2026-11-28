import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "How Helioforge works";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "How it works",
    title: "From sign-up to your first delivered order.",
  });
}
