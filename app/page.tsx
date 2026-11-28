import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  BarChart3,
  Boxes,
  Languages,
  LayoutTemplate,
  MessageCircle,
  PackageCheck,
  QrCode,
  Search,
  Truck,
} from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { CheckList, CtaBand, JsonLd, SectionHeading, TextLink, revealDelay } from "@/components/ui";
import { faqs } from "@/lib/faqs";
import { softwareJsonLd } from "@/lib/seo";
import { signUpUrl, site } from "@/lib/site";

export const metadata = {
  alternates: { canonical: site.origin },
};

const pillars = [
  {
    icon: LayoutTemplate,
    title: "Storefronts that look made for you",
    body: "Six themes tuned for fashion, home, beauty, electronics, tools and grocery. Your colours, logo and domain.",
    href: "/features#storefront",
    className: "bento__item--wide",
  },
  {
    icon: Languages,
    title: "English and اردو",
    body: "Every store runs in both languages, with proper right-to-left layout for Urdu shoppers.",
    href: "/features#language",
  },
  {
    icon: Banknote,
    title: "The ways Pakistan pays",
    body: "Cash on delivery, bank transfer and QR, with payment screenshots filed by a WhatsApp bot.",
    href: "/features#payments",
  },
  {
    icon: PackageCheck,
    title: "Orders, fulfilment and returns",
    body: "One queue from new order to delivered, returned or refunded. Staff see only what their role allows.",
    href: "/features#orders",
  },
  {
    icon: Boxes,
    title: "Dropship from Markaz",
    body: "Import supplier products in a few clicks and send supplier orders straight from the order screen.",
    href: "/features#sourcing",
  },
  {
    icon: Search,
    title: "Found on Google",
    body: "Search Console, product feeds, structured data, Meta Pixel and AI help writing your SEO.",
    href: "/features#growth",
    className: "bento__item--wide",
  },
];

const steps = [
  {
    title: "Create your store",
    body: "Sign up, choose a theme and add your logo. Go live on your store's web address, then connect your own domain when you're ready.",
  },
  {
    title: "Add your products",
    body: "Upload your catalogue or import from Markaz. Write it once; publish it in English and Urdu.",
  },
  {
    title: "Take orders your way",
    body: "Offer cash on delivery, bank transfer or QR. Confirm, pack and ship from a single queue.",
  },
  {
    title: "Pay only on success",
    body: "Each month you get a statement: 5% of merchandise that was delivered and paid. Nothing else.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={softwareJsonLd} />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__panel">
          <div className="hero__grid">
            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span className="pulse-dot" aria-hidden="true" />
                {site.tagline}
              </p>
              <h1 id="hero-title" className="hero__title">
                Launch your store free<span className="hero__stop">.</span>{" "}
                <span className="hero__accent">
                  Pay only when orders are delivered and&nbsp;paid
                </span>
              </h1>
              <p className="hero__lede">
                Helioforge gives you a bilingual storefront, cash on delivery, bank and QR payments
                checked on WhatsApp, and one console for every order — built for how Pakistan shops.
              </p>
              <div className="hero__actions">
                <a href={signUpUrl} className="btn btn--primary btn--lg">
                  Start your store free
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <Link href="/how-it-works" className="btn btn--outline-light btn--lg">
                  See how it works
                </Link>
              </div>
              <ul className="hero__facts" aria-label="Plan highlights">
                <li>No setup fee</li>
                <li>No monthly fee</li>
                <li>5% only on delivered and paid orders</li>
              </ul>
            </div>
            <HeroVisual />
          </div>
        </div>
      </section>

      <section className="strip" aria-label="Built for local commerce">
        <div className="container">
          <ul className="strip__list">
            <li>
              <Truck size={18} aria-hidden="true" /> Cash on delivery
            </li>
            <li>
              <QrCode size={18} aria-hidden="true" /> Bank transfer + QR
            </li>
            <li>
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp payment proofs
            </li>
            <li>
              <Languages size={18} aria-hidden="true" /> English + اردو
            </li>
            <li>
              <Boxes size={18} aria-hidden="true" /> Markaz dropshipping
            </li>
            <li>
              <BarChart3 size={18} aria-hidden="true" /> Google-ready SEO
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHeading
            id="pillars-title"
            eyebrow="One console"
            title="Everything a growing brand needs to sell online"
            lede="Stop stitching together a theme, a spreadsheet, three WhatsApp groups and a courier portal. Helioforge keeps the store, the orders and the money in one place."
          />
          <div className="bento">
            {pillars.map(({ icon: Icon, ...pillar }, i) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className={`bento__item reveal ${pillar.className ?? ""}`}
                style={revealDelay((i % 3) * 70)}
              >
                <span className="icon-tile" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                <span className="bento__more" aria-hidden="true">
                  Learn more <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="payments-title">
        <div className="container split">
          <div className="split__copy reveal">
            <p className="eyebrow eyebrow--on-dark">Payments</p>
            <h2 id="payments-title">Bank transfer proofs, sorted before you open WhatsApp</h2>
            <p className="lede">
              Shoppers pay to your bank account or scan your QR code at checkout, then send the
              screenshot on WhatsApp. The Helioforge bot matches it to the order and files it for
              you to approve. Cash on delivery stays one tap away.
            </p>
            <CheckList
              className="check-list--on-dark"
              items={[
                "Money goes straight to your own bank account",
                "Each screenshot is attached to the right order",
                "You approve every payment — nothing is marked paid without you",
              ]}
            />
          </div>
          <div className="chat-mock reveal" aria-hidden="true">
            <div className="chat-mock__head">
              <span className="chat-mock__avatar">
                <MessageCircle size={18} />
              </span>
              <span>
                <strong>Your store on WhatsApp</strong>
                <small>Payments assistant</small>
              </span>
            </div>
            <div className="chat-mock__body">
              <p className="bubble bubble--in">Assalam o alaikum, I paid for order #1042</p>
              <div className="bubble bubble--in bubble--image">
                <span className="receipt">
                  <span>Transfer receipt</span>
                  <strong>Rs 4,850</strong>
                  <span>To: Your Store · Bank account</span>
                </span>
              </div>
              <p className="bubble bubble--out">
                Shukriya! We&apos;ve received your screenshot for order #1042. The store will
                confirm shortly.
              </p>
              <p className="chat-mock__status">
                <PackageCheck size={16} /> Filed to order #1042 · awaiting your approval
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing-title">
        <div className="container">
          <div className="price-hero reveal">
            <div className="price-hero__figure">
              <span className="price-hero__number">5%</span>
              <span className="price-hero__caption">of delivered and paid merchandise</span>
            </div>
            <div className="price-hero__copy">
              <p className="eyebrow">Pricing</p>
              <h2 id="pricing-title">Free to launch&nbsp;— we only earn when you do</h2>
              <p>
                No setup fee, no monthly plan, no card on file. Cancelled, returned and undelivered
                orders cost you nothing, and shipping and tax are never part of the commission.
              </p>
              <TextLink href="/pricing">See pricing and examples</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading
            id="steps-title"
            eyebrow="How it works"
            title="From sign-up to first delivered order"
            align="center"
          />
          <ol className="steps">
            {steps.map((step, i) => (
              <li key={step.title} className="steps__item reveal" style={revealDelay(i * 80)}>
                <span className="steps__index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="center-link">
            <TextLink href="/how-it-works">The full walkthrough</TextLink>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="bilingual-title">
        <div className="container split split--reverse">
          <div className="split__copy reveal">
            <p className="eyebrow">Bilingual by default</p>
            <h2 id="bilingual-title">Speak to every shopper in the language they think in</h2>
            <p className="lede">
              Switch your storefront between English and Urdu and the whole layout mirrors —
              navigation, product pages and checkout. No second store to maintain.
            </p>
            <TextLink href="/features#language">How bilingual stores work</TextLink>
          </div>
          <div className="lang-demo reveal" aria-hidden="true">
            <div className="product-mock">
              <span className="product-mock__image product-mock__image--a" />
              <span className="product-mock__tag">New</span>
              <strong>Embroidered lawn suit</strong>
              <span>3-piece · Unstitched</span>
              <span className="product-mock__price">Rs 6,450</span>
              <span className="product-mock__btn">Add to cart</span>
            </div>
            <div className="product-mock product-mock--rtl" dir="rtl" lang="ur">
              <span className="product-mock__image product-mock__image--b" />
              <span className="product-mock__tag">نیا</span>
              <strong>کڑھائی والا لان سوٹ</strong>
              <span>تین پیس · ان سلا</span>
              <span className="product-mock__price">Rs 6,450</span>
              <span className="product-mock__btn">کارٹ میں شامل کریں</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="faq-teaser-title">
        <div className="container faq-teaser">
          <SectionHeading
            id="faq-teaser-title"
            eyebrow="Questions"
            title="Straight answers before you start"
            lede={
              <>
                More in the <Link href="/faq">full FAQ</Link>, or{" "}
                <Link href="/contact">ask us directly</Link>.
              </>
            }
          />
          <div className="faq-list reveal">
            {faqs.slice(0, 4).map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
