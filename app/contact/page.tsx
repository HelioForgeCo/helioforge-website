import Link from "next/link";
import { LifeBuoy, Mail, MessageCircle } from "lucide-react";
import { JsonLd, PageIntro } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatWhatsapp, signInUrl, site, whatsappUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Talk to the Helioforge team by email or WhatsApp about opening a store, pricing, payments or your existing account.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsapp = whatsappUrl("Hi Helioforge, I'd like to know more about opening a store.");
  const subject = encodeURIComponent("Opening a store on Helioforge");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageIntro
        eyebrow="Contact"
        title="Talk to a person, not a ticket queue"
        lede="Questions about opening a store, pricing or moving from another platform? Write to us in English or Urdu. We usually reply within one business day."
      />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Ways to contact us">
        <div className="container contact-grid">
          <div className="contact-card reveal">
            <span className="icon-tile" aria-hidden="true">
              <Mail size={22} />
            </span>
            <h2>Email</h2>
            <p>Best for detailed questions, partnership enquiries and anything with attachments.</p>
            <p className="contact-card__value">{site.email}</p>
            <a href={`mailto:${site.email}?subject=${subject}`} className="btn btn--dark">
              Write an email
            </a>
          </div>
          <div className="contact-card reveal">
            <span className="icon-tile" aria-hidden="true">
              <MessageCircle size={22} />
            </span>
            <h2>WhatsApp</h2>
            {site.whatsapp && whatsapp ? (
              <>
                <p>Quick questions before you sign up. Messages only, no calls please.</p>
                <p className="contact-card__value">{formatWhatsapp(site.whatsapp)}</p>
                <a
                  href={whatsapp}
                  className="btn btn--dark"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Message us on WhatsApp
                  <span className="visually-hidden"> (opens WhatsApp in a new tab)</span>
                </a>
              </>
            ) : (
              <>
                <p>
                  Our WhatsApp line for merchants is opening soon. Until then, email reaches the
                  same team.
                </p>
                <a href={`mailto:${site.email}?subject=${subject}`} className="btn btn--ghost">
                  Email us instead
                </a>
              </>
            )}
          </div>
        </div>
        <div className="container" style={{ marginTop: 14 }}>
          <div
            className="card reveal"
            style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 18 }}
          >
            <span className="icon-tile icon-tile--soft" aria-hidden="true">
              <LifeBuoy size={22} />
            </span>
            <div style={{ flex: "1 1 260px" }}>
              <h2 style={{ fontSize: "1.2rem" }}>Already a merchant?</h2>
              <p>
                Sign in to your console for support options, or email us from the address on your
                account so we can find your store quickly.
              </p>
            </div>
            <a href={signInUrl} className="btn btn--ghost">
              Sign in
            </a>
          </div>
          <p className="notice reveal" style={{ marginTop: 14 }}>
            Shopping in a store built on Helioforge? Please contact that store directly about your
            order — each store handles its own orders, deliveries and refunds. To report a store
            that breaks our <Link href="/legal/acceptable-use">Acceptable Use Policy</Link>, email
            us.
          </p>
        </div>
      </section>
    </>
  );
}
