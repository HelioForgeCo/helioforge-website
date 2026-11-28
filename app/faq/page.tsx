import Link from "next/link";
import { CtaBand, JsonLd, PageIntro } from "@/components/ui";
import { faqs, type Faq } from "@/lib/faqs";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ",
  description:
    "Answers about Helioforge pricing, the 5% commission, cash on delivery, bank transfer and WhatsApp payments, Urdu storefronts, custom domains and dropshipping.",
  path: "/faq",
});

const topics: Faq["topic"][] = ["Pricing", "Payments", "Store", "Account"];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <PageIntro
        eyebrow="FAQ"
        title="Questions merchants ask us"
        lede={
          <>
            Can&apos;t find what you need? <Link href="/contact">Contact us</Link> and a person will
            reply, usually within one business day.
          </>
        }
      />
      <section
        className="section"
        style={{ paddingTop: 0 }}
        aria-label="Frequently asked questions"
      >
        <div className="container" style={{ display: "grid", gap: 56 }}>
          {topics.map((topic) => (
            <div key={topic} className="faq-teaser">
              <h2 className="reveal" style={{ fontSize: "1.6rem" }}>
                {topic}
              </h2>
              <div className="faq-list reveal">
                {faqs
                  .filter((faq) => faq.topic === topic)
                  .map((faq) => (
                    <details key={faq.question} className="faq-item">
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
