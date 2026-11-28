import { Handshake, HeartHandshake, Sun } from "lucide-react";
import { CtaBand, JsonLd, PageIntro, SectionHeading } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Helioforge is building ecommerce software for Pakistan's physical-goods brands, priced so we only earn when merchants make delivered, paid sales.",
  path: "/about",
});

const values = [
  {
    icon: Handshake,
    title: "Paid when you are",
    body: "Our only income is a share of orders that reach your customer and get paid. If a feature does not help you sell, it does not help us either.",
  },
  {
    icon: Sun,
    title: "Built for here",
    body: "Cash on delivery, bank transfers, WhatsApp and Urdu are not add-ons for us. They are how commerce works in Pakistan, so they are the core of the product.",
  },
  {
    icon: HeartHandshake,
    title: "Plain dealing",
    body: "Clear pricing, plain-English policies, your data exportable, and no contract to lock you in. We would rather earn your business every month.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageIntro
        eyebrow="About Helioforge"
        title="Forging the tools Pakistani brands deserve"
        lede="Selling online in Pakistan means juggling COD parcels, payment screenshots, Urdu and English customers and a dozen WhatsApp chats. Most ecommerce software was built for somewhere else. Helioforge is built for here."
      />
      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="story-title">
        <div className="container split split--top">
          <div className="split__copy reveal">
            <h2 id="story-title">Why we started</h2>
          </div>
          <div className="prose reveal">
            <p>
              Thousands of Pakistani businesses sell clothes, cosmetics, home goods, electronics and
              food through Instagram pages and WhatsApp groups. They have loyal customers and
              products people want, but the tools to run a proper store have been expensive,
              foreign-priced, or missing the basics like cash on delivery and Urdu.
            </p>
            <p>
              Helioforge brings those pieces together: a storefront that looks professional on any
              phone, payments that match how customers actually pay, and a console that tracks every
              order from confirmation to delivery or return.
            </p>
            <p>
              We chose a simple business model on purpose. There is no subscription to justify, so
              our success depends entirely on yours: we earn 5% of merchandise only when an order is
              delivered and paid.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--tint" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading id="values-title" eyebrow="What we believe" title="How we work" />
          <div className="values">
            {values.map(({ icon: Icon, ...value }) => (
              <div key={value.title} className="card reveal">
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="name-title">
        <div className="container split split--top">
          <div className="split__copy reveal">
            <p className="eyebrow">The name</p>
            <h2 id="name-title">
              Helios, the sun&nbsp;— and a forge, where things are made strong
            </h2>
          </div>
          <div className="prose reveal">
            <p>
              Our mark is a solar aperture around a forged hexagonal core: the energy and reach of a
              brand that is seen, around a business that is built to last. It is what we hope every
              Helioforge store becomes.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
