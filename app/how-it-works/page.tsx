import { CheckList, CtaBand, JsonLd, PageIntro } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { signUpUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "Create your Helioforge store, add or import products, take cash on delivery, bank transfer and QR orders, and pay 5% only on delivered and paid merchandise each month.",
  path: "/how-it-works",
});

const steps = [
  {
    title: "Create your account and store",
    body: "Sign up with your email and phone number, name your store and pick one of six themes. Add your logo, colours and the pages shoppers expect: about, contact, returns and delivery.",
    points: [
      "Free — no card required",
      "Guided onboarding checklist in the console",
      "Connect your own domain now or later",
    ],
  },
  {
    title: "Add your products",
    body: "Create products with photos, variants and stock, or import a range from your dropshipping supplier in a few clicks. Add Urdu names and descriptions so your store reads naturally in both languages.",
    points: [
      "Variants for sizes and colours",
      "Supplier import for dropshipping",
      "AI help drafting SEO titles and descriptions",
    ],
  },
  {
    title: "Set up payments and delivery",
    body: "Turn on cash on delivery, add your bank account and QR code for transfers, and connect your store's WhatsApp number so the bot can file payment screenshots. Set delivery charges by zone.",
    points: [
      "Shoppers pay you directly",
      "WhatsApp payment proofs linked to orders",
      "Shipping zones and delivery charges",
    ],
  },
  {
    title: "Launch and grow",
    body: "Share your store link on Instagram, Facebook, TikTok and WhatsApp. Verify your store with Google Search Console, connect Meta Pixel, and submit your product feed to reach shoppers who are searching.",
    points: [
      "Sitemap and structured data for every store",
      "Meta Pixel and product feed",
      "Discounts, campaigns and checkout reminders",
    ],
  },
  {
    title: "Fulfil, deliver and handle returns",
    body: "Confirm new orders, pack and ship them, and record tracking so customers can follow their parcel. When something comes back, record the return and refund against the original order.",
    points: [
      "One order queue for the whole team",
      "Staff roles for packers and managers",
      "Supplier orders sent from the same screen",
    ],
  },
  {
    title: "Pay 5% on what was delivered and paid",
    body: "At the start of each month you receive a statement for each store, listing every order that was delivered and paid, its merchandise value and the 5% commission. You pay it by bank transfer within 15 days.",
    points: [
      "No setup or monthly fees",
      "Shipping and tax excluded",
      "Returns credited on the next statement",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How it works", path: "/how-it-works" },
        ])}
      />
      <PageIntro
        eyebrow="How it works"
        title="From sign-up to your first delivered order"
        lede="Most merchants can open a store in an afternoon. Here is what happens at each step, and what Helioforge does for you along the way."
      >
        <a href={signUpUrl} className="btn btn--primary btn--lg">
          Start your store free
        </a>
      </PageIntro>
      <section className="section" style={{ paddingTop: 0 }} aria-label="Steps">
        <div className="container">
          <ol className="timeline">
            {steps.map((step, i) => (
              <li key={step.title} className="timeline__item reveal">
                <span className="timeline__step" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>
                    <span className="visually-hidden">Step {i + 1}: </span>
                    {step.title}
                  </h2>
                  <p>{step.body}</p>
                </div>
                <CheckList items={step.points} />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
