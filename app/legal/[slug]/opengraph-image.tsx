import { findPolicy, policies } from "@/content/legal";
import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Helioforge policy";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return policies.map((policy) => ({ slug: policy.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const policy = findPolicy((await params).slug);
  return renderOg({ eyebrow: "Legal", title: policy?.title ?? "Policies" });
}
