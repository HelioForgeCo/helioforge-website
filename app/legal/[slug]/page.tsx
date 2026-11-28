import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Scale } from "lucide-react";
import { JsonLd } from "@/components/ui";
import { findPolicy, policies } from "@/content/legal";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map((policy) => ({ slug: policy.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const policy = findPolicy((await params).slug);
  if (!policy) return {};
  return pageMetadata({
    title: policy.title,
    description: policy.summary,
    path: `/legal/${policy.slug}`,
  });
}

const longDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Asia/Karachi" });

export default async function PolicyPage({ params }: { params: Params }) {
  const policy = findPolicy((await params).slug);
  if (!policy) notFound();
  const others = policies.filter((item) => item.slug !== policy.slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Legal", path: "/legal" },
          { name: policy.title, path: `/legal/${policy.slug}` },
        ])}
      />
      <section className="page-intro">
        <div className="container page-intro__inner">
          <p className="eyebrow">
            <Link href="/legal">Legal</Link>
          </p>
          <h1 className="display">{policy.title}</h1>
          <p className="lede">{policy.summary}</p>
          <p className="legal-meta">
            <span>Version {policy.version}</span>
            <span>Effective {longDate.format(new Date(policy.effectiveDate))}</span>
            <span>Applies to merchants and visitors in Pakistan</span>
          </p>
          <aside className="review-note" aria-label="Draft notice">
            <Scale size={20} aria-hidden="true" />
            <p>
              <strong>Draft for legal review.</strong> This policy is written in plain English for a
              Pakistan-based business and should be reviewed by a qualified lawyer before it is
              relied on.
            </p>
          </aside>
        </div>
      </section>
      <div className="container legal-layout">
        <nav className="legal-toc" aria-label="On this page">
          <h2>On this page</h2>
          <ol>
            {policy.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="prose" aria-labelledby="policy-title">
          <h2 id="policy-title" className="visually-hidden">
            {policy.title}
          </h2>
          {policy.sections.map((section) => (
            <section key={section.id} aria-labelledby={section.id}>
              <h2 id={section.id}>{section.heading}</h2>
              {section.blocks.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i}>{block}</p>
                ) : (
                  <ul key={i}>
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <h2>Related policies</h2>
          <ul>
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/legal/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </>
  );
}
