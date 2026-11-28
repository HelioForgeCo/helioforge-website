import Link from "next/link";
import { ArrowRight, Minus } from "lucide-react";
import { CommissionCalculator } from "@/components/commission-calculator";
import { CheckList, CtaBand, JsonLd, PageIntro, SectionHeading } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata, softwareJsonLd } from "@/lib/seo";
import { signUpUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Free to launch with no setup or monthly fees. Helioforge charges 5% only on delivered and paid merchandise, excluding shipping and tax, on one monthly statement.",
  path: "/pricing",
});

const examples = [
  {
    order: "Rs 10,000 of goods + Rs 300 delivery, delivered and COD collected",
    charged: true,
    fee: "Rs 500",
  },
  {
    order: "Rs 2,500 of skincare, paid by bank transfer, delivered",
    charged: true,
    fee: "Rs 125",
  },
  {
    order: "Rs 6,000 COD order, never delivered (refused at the door)",
    charged: false,
    fee: "Rs 0",
  },
  { order: "Rs 3,200 order, cancelled before dispatch", charged: false, fee: "Rs 0" },
  {
    order: "Rs 5,000 order delivered, later returned and refunded",
    charged: false,
    fee: "Rs 0 (reversed)",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={softwareJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <PageIntro
        eyebrow="Pricing"
        title={"Free to launch\u00a0— 5% only when an order is delivered and paid"}
        lede="5% of merchandise actually paid for after discounts, on delivered orders only. No commission on shipping or tax, reversed on refunds, billed on one monthly statement. Plus applicable taxes."
      />

      <section className="section" style={{ paddingTop: 0 }} aria-label="Plan">
        <div className="container">
          <div className="plan reveal">
            <div className="plan__main">
              <h2 className="eyebrow">Launch plan</h2>
              <div className="plan__price">
                <strong>5%</strong>
                <span>of merchandise on delivered, paid orders</span>
              </div>
              <p>
                Charged on what the customer actually paid for the goods, after discounts. No
                commission on shipping or tax, nothing on undelivered orders, and reversed when you
                refund. Plus applicable taxes.
              </p>
              <a href={signUpUrl} className="btn btn--primary btn--lg">
                Start your store free
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <small>No card required. Close your store at any time.</small>
            </div>
            <div className="plan__details">
              <div className="plan__columns">
                <div>
                  <h3>Included from day one</h3>
                  <CheckList
                    items={[
                      "All six storefront themes",
                      "English and Urdu with RTL",
                      "Cash on delivery, bank transfer and QR",
                      "WhatsApp payments assistant",
                      "Orders, fulfilment and returns",
                      "Markaz import and supplier orders",
                      "SEO, product feeds and Meta Pixel",
                      "AI SEO help",
                      "Staff roles and multiple stores",
                      "Custom domain connection",
                    ]}
                  />
                </div>
                <div>
                  <h3>What you will never pay</h3>
                  <ul className="no-list">
                    {[
                      "Setup fee",
                      "Monthly subscription",
                      "Per-product or per-staff fees",
                      "Commission on shipping or tax",
                      "Commission on failed or returned orders",
                      "Late fees or interest on statements",
                    ].map((item) => (
                      <li key={item}>
                        <span className="no-list__icon" aria-hidden="true">
                          <Minus size={14} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="notice">
                Third-party costs are separate and paid to those providers directly: your courier,
                your bank, your domain registration, and any Markaz or supplier charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="calc-title">
        <div className="container">
          <SectionHeading
            id="calc-title"
            eyebrow="Calculator"
            title="See what a month would cost"
            lede="Change the numbers to match your store. The commission is worked out only on orders that end up delivered and paid."
          />
          <div className="reveal">
            <CommissionCalculator rate={site.commissionRate} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="examples-title">
        <div className="container">
          <SectionHeading
            id="examples-title"
            eyebrow="Examples"
            title="Which orders are charged?"
            lede="Commission is counted in the month an order becomes both delivered and paid."
          />
          <div className="worked reveal">
            <div className="worked__card">
              <p className="worked__label">Delivered and paid</p>
              <dl>
                <div>
                  <dt>Goods</dt>
                  <dd>Rs 10,000</dd>
                </div>
                <div>
                  <dt>Delivery charge</dt>
                  <dd>Rs 300 · not charged</dd>
                </div>
                <div className="worked__total">
                  <dt>Commission</dt>
                  <dd>Rs 500</dd>
                </div>
              </dl>
            </div>
            <div className="worked__card worked__card--muted">
              <p className="worked__label">COD order never delivered</p>
              <dl>
                <div>
                  <dt>Goods</dt>
                  <dd>Rs 10,000</dd>
                </div>
                <div>
                  <dt>Delivery charge</dt>
                  <dd>Rs 300</dd>
                </div>
                <div className="worked__total">
                  <dt>Commission</dt>
                  <dd>Rs 0</dd>
                </div>
              </dl>
            </div>
          </div>
          <div
            className="table-wrap reveal"
            role="region"
            aria-label="Example orders and their commission"
            tabIndex={0}
          >
            <table className="example-table">
              <caption className="visually-hidden">Example orders and their commission</caption>
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Charged?</th>
                  <th scope="col">Commission</th>
                </tr>
              </thead>
              <tbody>
                {examples.map((example) => (
                  <tr key={example.order}>
                    <td>{example.order}</td>
                    <td>
                      <span className={`pill ${example.charged ? "pill--yes" : "pill--no"}`}>
                        {example.charged ? "Yes" : "No"}
                      </span>
                    </td>
                    <td>{example.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="billing-title">
        <div className="container">
          <SectionHeading
            id="billing-title"
            eyebrow="Billing"
            title="One clear statement a month"
          />
          <div className="card-grid card-grid--3">
            {[
              {
                title: "Your money stays yours",
                body: "COD is settled to you by your courier and bank transfers land in your own account. We never hold your customers' payments.",
              },
              {
                title: "Itemised every month",
                body: "In the first week of each month you get a statement listing each delivered and paid order, its merchandise value and the 5%.",
              },
              {
                title: "Pay by bank transfer",
                body: "Settle within 15 days. Returns recorded after a charge are credited on the next statement.",
              },
            ].map((item) => (
              <div key={item.title} className="card reveal">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <p className="center-link">
            Full details in the{" "}
            <Link href="/legal/commission-and-refunds" className="text-link">
              Commission &amp; Refund Policy
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand title="Your first sale is the first time you pay us anything" />
    </>
  );
}
