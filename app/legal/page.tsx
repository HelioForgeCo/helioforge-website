import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd, PageIntro } from "@/components/ui";
import { policies } from "@/content/legal";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Legal and policies",
  description:
    "Helioforge Terms of Service, Merchant Agreement, Privacy Policy, Acceptable Use Policy, Commission & Refund Policy and Cookie Policy in plain English.",
  path: "/legal",
});

export default function LegalIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Legal", path: "/legal" },
        ])}
      />
      <PageIntro
        eyebrow="Legal"
        title="Our policies, in plain English"
        lede="The agreements that apply when you use Helioforge, written to be read. If anything is unclear, ask us before you sign up."
      />
      <div className="container">
        <ul className="policy-index" style={{ listStyle: "none", margin: 0 }}>
          {policies.map((policy) => (
            <li key={policy.slug} style={{ display: "grid" }}>
              <Link href={`/legal/${policy.slug}`} className="policy-card reveal">
                <h2 style={{ fontSize: "1.3rem" }}>{policy.title}</h2>
                <p>{policy.summary}</p>
                <span className="text-link" aria-hidden="true">
                  Read <ArrowRight size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
