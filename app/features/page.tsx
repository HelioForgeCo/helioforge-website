import type { CSSProperties } from "react";
import {
  BarChart3,
  Banknote,
  Boxes,
  Brain,
  FileSearch,
  Globe,
  MessageCircle,
  PackageCheck,
  QrCode,
  RotateCcw,
  Rss,
  Store,
  Target,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { CtaBand, JsonLd, PageIntro, revealDelay } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { signUpUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Features",
  description:
    "Six storefront themes, English and Urdu with RTL, cash on delivery, bank transfer and QR with a WhatsApp payments bot, orders and returns, dropshipping from suppliers, SEO and Meta Pixel.",
  path: "/features",
});

const themes = [
  { name: "North", category: "Lifestyle", colors: ["#ffffff", "#2c5145", "#f4ce38"] },
  { name: "Atelier", category: "Artisan & home", colors: ["#f7f7f5", "#464b43", "#d9ddcf"] },
  { name: "Forge", category: "Tools & equipment", colors: ["#f1f2f0", "#343630", "#f4ce38"] },
  { name: "Bloom", category: "Beauty & care", colors: ["#fbf2f5", "#754459", "#e3cbd3"] },
  { name: "Circuit", category: "Electronics", colors: ["#eff7f7", "#1b7177", "#252621"] },
  { name: "Harvest", category: "Grocery & food", colors: ["#f3f7ef", "#547644", "#92415a"] },
];

type Feature = { icon: LucideIcon; title: string; body: string };

const sections: {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  features: Feature[];
}[] = [
  {
    id: "payments",
    eyebrow: "Payments",
    title: "Take payment the way your customers already pay",
    lede: "No payment gateway to apply for and no money held by us. Shoppers pay you directly; Helioforge keeps the records straight.",
    features: [
      {
        icon: Truck,
        title: "Cash on delivery",
        body: "The default for most Pakistani shoppers. Track which orders are out for delivery, collected and settled by the courier.",
      },
      {
        icon: QrCode,
        title: "Bank transfer and QR",
        body: "Show your account details and QR code at checkout and on the order page, so customers can pay from any banking or wallet app.",
      },
      {
        icon: MessageCircle,
        title: "WhatsApp screenshot bot",
        body: "Customers send their payment screenshot to your WhatsApp number. The bot files it on the right order and replies; you approve with one tap.",
      },
    ],
  },
  {
    id: "orders",
    eyebrow: "Orders",
    title: "One queue from new order to delivered",
    lede: "See what needs confirming, packing and shipping today. Every change is recorded so your team always knows where an order stands.",
    features: [
      {
        icon: PackageCheck,
        title: "Order management",
        body: "Confirm, edit and cancel orders, add notes, and keep customers informed with branded order emails.",
      },
      {
        icon: Truck,
        title: "Fulfilment",
        body: "Pack and ship from a dedicated fulfilment view, record tracking numbers, and let customers follow their parcel on your Track order page.",
      },
      {
        icon: RotateCcw,
        title: "Returns and refunds",
        body: "Record returns, exchanges and refunds against the original order. Refunded merchandise is credited on your next commission statement.",
      },
    ],
  },
  {
    id: "sourcing",
    eyebrow: "Sourcing",
    title: "Sell without holding stock",
    lede: "Start with dropshipping, add your own inventory later, or run both. Helioforge keeps supplier orders tied to customer orders.",
    features: [
      {
        icon: Boxes,
        title: "Supplier product import",
        body: "Bring in products from your dropshipping supplier with their images and details, then set your own prices and write your own descriptions.",
      },
      {
        icon: Truck,
        title: "Supplier orders",
        body: "When a customer orders, place the supplier order from the same screen. As the supplier order moves, the store order moves with it.",
      },
      {
        icon: Store,
        title: "Inventory across locations",
        body: "Keep stock counts for your own warehouse or shop alongside dropshipped items, with transfers between locations.",
      },
    ],
  },
  {
    id: "growth",
    eyebrow: "Growth",
    title: "Get found, then learn what works",
    lede: "The technical SEO is handled for every store, and the tools to measure and improve it are built into the console.",
    features: [
      {
        icon: FileSearch,
        title: "SEO and Google Search Console",
        body: "Sitemaps, clean product URLs, structured data and meta tags out of the box. Verify your store with Google and Bing from the console.",
      },
      {
        icon: Rss,
        title: "Product feeds",
        body: "An always-current product feed with gallery images, ready for Google Merchant Center and other shopping channels.",
      },
      {
        icon: Target,
        title: "Meta Pixel",
        body: "Connect your Pixel to measure Facebook and Instagram campaigns and build audiences from real store activity.",
      },
      {
        icon: BarChart3,
        title: "Analytics",
        body: "Sales, orders, top products and search performance in one place, so you can see which products and campaigns earn their keep.",
      },
      {
        icon: Brain,
        title: "AI SEO help",
        body: "Draft product titles, descriptions and meta text with AI, grounded in your catalogue. You review and approve before anything goes live.",
      },
      {
        icon: Banknote,
        title: "Discounts and campaigns",
        body: "Discount codes, campaigns and checkout reminders for shoppers who did not finish their order.",
      },
    ],
  },
  {
    id: "team",
    eyebrow: "Team and scale",
    title: "Built to grow past the first hundred orders",
    lede: "Bring in help without handing over the keys, put the store on your own domain, and run more than one brand from one login.",
    features: [
      {
        icon: Users,
        title: "Staff roles",
        body: "Invite staff by email and give each a role, so packers see fulfilment and only owners see finance and settings.",
      },
      {
        icon: Globe,
        title: "Custom domains",
        body: "Connect a domain you own, such as yourbrand.pk. The console shows the DNS records to add and checks them for you.",
      },
      {
        icon: Store,
        title: "Multi-store",
        body: "Run separate stores for separate brands, each with its own theme, catalogue, team and monthly statement.",
      },
    ],
  },
];

const navItems = [
  { id: "storefront", label: "Storefront" },
  { id: "language", label: "English + Urdu" },
  ...sections.map((section) => ({ id: section.id, label: section.eyebrow })),
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ])}
      />
      <PageIntro
        eyebrow="Features"
        title="Everything you need to sell online in Pakistan"
        lede="A storefront your customers trust, payments they already use, and a console that keeps every order, return and rupee in order."
      >
        <a href={signUpUrl} className="btn btn--primary btn--lg">
          Start your store free
        </a>
      </PageIntro>

      <nav className="feature-nav" aria-label="Feature sections">
        <div className="container">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section id="storefront" className="feature-block" aria-labelledby="storefront-title">
        <div className="container">
          <div className="feature-block__head reveal">
            <div>
              <p className="eyebrow">Storefront</p>
              <h2 id="storefront-title">Six themes, each made for a kind of shop</h2>
            </div>
            <p className="lede">
              Pick the theme that fits what you sell, then make it yours with your logo, colours,
              banners and pages. Every theme is fast on mobile data and installable as an app on
              shoppers&apos; phones.
            </p>
          </div>
          <ul className="theme-grid" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {themes.map((theme, i) => (
              <li
                key={theme.name}
                className="theme-card reveal"
                style={
                  {
                    ...revealDelay(i * 60),
                    "--theme-bg": theme.colors[0],
                    "--theme-ink": theme.colors[1],
                    "--theme-accent": theme.colors[2],
                  } as CSSProperties
                }
              >
                <div className="theme-card__preview" aria-hidden="true">
                  <span className="theme-card__bar" />
                  <span className="theme-card__hero" />
                  <span className="theme-card__tiles">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
                <div className="theme-card__body">
                  <strong>{theme.name}</strong>
                  <span>{theme.category}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="language" className="feature-block" aria-labelledby="language-title">
        <div className="container">
          <div className="feature-block__head reveal">
            <div>
              <p className="eyebrow">English + Urdu</p>
              <h2 id="language-title">One store, two languages, both done properly</h2>
            </div>
            <p className="lede">
              Shoppers switch between English and Urdu at any time. In Urdu the whole store mirrors
              right-to-left — menus, product pages, cart and checkout — with type that is easy to
              read on small screens.
            </p>
          </div>
          <div className="rtl-demo reveal" aria-hidden="true">
            <div className="rtl-demo__pane">
              <small>English</small>
              <div className="rtl-demo__nav">
                <span>Home</span>
                <span>New arrivals</span>
                <span>Track order</span>
              </div>
              <div className="rtl-demo__row">
                <span>Subtotal</span>
                <strong>Rs 6,450</strong>
              </div>
              <div className="rtl-demo__row">
                <span>Delivery</span>
                <strong>Rs 250</strong>
              </div>
              <div className="rtl-demo__row">
                <span>Payment</span>
                <strong>Cash on delivery</strong>
              </div>
            </div>
            <div className="rtl-demo__pane" dir="rtl" lang="ur">
              <small>اردو</small>
              <div className="rtl-demo__nav">
                <span>ہوم</span>
                <span>نئی آمد</span>
                <span>آرڈر ٹریک کریں</span>
              </div>
              <div className="rtl-demo__row">
                <span>ذیلی کل</span>
                <strong>Rs 6,450</strong>
              </div>
              <div className="rtl-demo__row">
                <span>ڈیلیوری</span>
                <strong>Rs 250</strong>
              </div>
              <div className="rtl-demo__row">
                <span>ادائیگی</span>
                <strong>کیش آن ڈیلیوری</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="feature-block"
          aria-labelledby={`${section.id}-title`}
        >
          <div className="container">
            <div className="feature-block__head reveal">
              <div>
                <p className="eyebrow">{section.eyebrow}</p>
                <h2 id={`${section.id}-title`}>{section.title}</h2>
              </div>
              <p className="lede">{section.lede}</p>
            </div>
            <ul
              className={`feature-list ${section.features.length % 3 === 0 ? "feature-list--3" : ""}`}
              style={{ listStyle: "none", margin: 0, padding: 0 }}
            >
              {section.features.map(({ icon: Icon, ...feature }, i) => (
                <li key={feature.title} className="card reveal" style={revealDelay((i % 3) * 70)}>
                  <span className="icon-tile icon-tile--soft" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section section--tint" aria-labelledby="more-title">
        <div className="container">
          <h2 id="more-title" className="reveal" style={{ marginBottom: 24 }}>
            And the everyday essentials
          </h2>
          <ul className="more-list reveal">
            {[
              "Customer accounts and order history",
              "Product variants, sizes and colours",
              "Collections and categories",
              "Product reviews",
              "Shipping zones and delivery charges",
              "Content pages and blog",
              "Two-step verification",
              "Monthly commission statements",
              "Installable store app (PWA)",
            ].map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
