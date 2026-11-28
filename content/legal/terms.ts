import { LEGAL_EFFECTIVE_DATE, type Policy } from "./types";
import { site } from "@/lib/site";

const email = site.email;
const us = site.legalName;

export const terms: Policy = {
  version: "1.0",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  slug: "terms",
  title: "Terms of Service",
  shortTitle: "Terms of Service",
  summary:
    "The rules for using the Helioforge website, console and storefront services, and what each side can expect from the other.",
  sections: [
    {
      id: "about",
      heading: "About these terms",
      blocks: [
        `These Terms of Service ("Terms") are an agreement between you and ${us} ("Helioforge", "we", "us"). They apply when you visit helioforge.co, create an account, or use the Helioforge merchant console, storefronts and related services (together, the "Services").`,
        "If you open a store, the Merchant Agreement, the Commission & Refund Policy, the Acceptable Use Policy and the Privacy Policy also apply. If they conflict with these Terms on a merchant matter, the Merchant Agreement wins.",
        'If you use the Services on behalf of a business, you confirm that you are authorised to accept these Terms for that business, and "you" means the business.',
      ],
    },
    {
      id: "eligibility",
      heading: "Who can use Helioforge",
      blocks: [
        {
          list: [
            "You must be at least 18 years old and able to enter a binding contract under the laws of Pakistan.",
            "Merchant accounts are for selling physical goods to customers. The Services are designed for businesses operating in Pakistan.",
            "You must not use the Services if we have previously closed your account for breaking our policies, unless we agree in writing.",
          ],
        },
      ],
    },
    {
      id: "accounts",
      heading: "Your account",
      blocks: [
        "You must give accurate information when you sign up and keep it up to date, including your business name, contact details and the bank account details you show to shoppers.",
        "You are responsible for everything that happens under your account, including actions by staff you invite. Keep your password private, turn on two-step verification where offered, and tell us straight away at " +
          email +
          " if you think your account has been accessed without permission.",
      ],
    },
    {
      id: "services",
      heading: "What we provide",
      blocks: [
        "Helioforge provides software that lets you build an online store, list products, receive and manage orders, record payments, and connect tools such as Google Search Console, Meta Pixel, WhatsApp and supplier catalogues.",
        "We are a technology provider. We are not the seller of your products, a courier, a bank or a payment service provider. Contracts for the sale of goods are between you and your customers.",
        "Helioforge is under active development. We add, change and occasionally remove features. If we remove a feature that materially reduces what a paying merchant can do, we will give reasonable notice where we can.",
      ],
    },
    {
      id: "fees",
      heading: "Fees",
      blocks: [
        "Opening a store is free and there are no setup or monthly fees. We charge a commission on delivered and paid merchandise as set out in the Commission & Refund Policy. If we ever introduce new paid features or change the commission, we will tell you at least 30 days in advance and the change will only apply from the date stated in the notice.",
      ],
    },
    {
      id: "third-parties",
      heading: "Third-party services",
      blocks: [
        "Some features depend on services we do not control, such as WhatsApp (Meta), Google, dropshipping suppliers, couriers, domain registrars, email providers and AI model providers. Your use of those services is also governed by their own terms. We are not responsible for their availability, pricing or decisions, but we will try to tell you promptly when an outage affects your store.",
      ],
    },
    {
      id: "content",
      heading: "Your content and our software",
      blocks: [
        "You keep ownership of the content you upload — product photos, descriptions, logos and customer lists. You give us a non-exclusive, worldwide, royalty-free licence to host, copy, display, translate, resize and transmit that content only as needed to run and improve the Services and to show your store to shoppers and search engines.",
        "You must have the rights to everything you upload. If someone tells us your content infringes their rights, we may remove it while we look into it.",
        "Helioforge, including our software, storefront themes, designs, logos and documentation, belongs to us or our licensors. We give you a limited, non-transferable right to use it while your account is active. You must not copy, resell, reverse engineer or build a competing product from the Services.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "Acceptable use",
      blocks: [
        "You must follow the Acceptable Use Policy. In short: sell only lawful goods, be honest with shoppers, do not send spam, and do not attack or overload our systems.",
      ],
    },
    {
      id: "availability",
      heading: "Availability and support",
      blocks: [
        "We work hard to keep the Services running and secure, but we do not promise that they will be uninterrupted or error-free. We may carry out planned maintenance, ideally at quiet hours in Pakistan time, and will try to warn you in advance of anything significant.",
        `Support is available by email at ${email}. We aim to reply within one business day.`,
      ],
    },
    {
      id: "suspension",
      heading: "Suspension and closure",
      blocks: [
        "You can close your account at any time from the console or by emailing us. Commission already earned remains payable.",
        "We may suspend or close an account, or remove a listing, if you seriously or repeatedly break these Terms or our policies, if commission stays unpaid after a reminder, if we are required to by law or a competent authority, or if your account creates a risk of fraud or harm to shoppers, other merchants or us. Where it is reasonable and lawful, we will tell you why and give you a chance to fix the problem first.",
        "After closure we keep your data for the periods set out in the Privacy Policy, and you can ask for an export of your store data within 30 days.",
      ],
    },
    {
      id: "disclaimers",
      heading: "Disclaimers",
      blocks: [
        'Except as expressly stated in these Terms, the Services are provided "as is" and "as available". To the extent the law allows, we disclaim implied warranties such as fitness for a particular purpose. We do not guarantee any level of sales, search ranking or advertising results, and suggestions from our AI tools must be reviewed by you before you publish them.',
      ],
    },
    {
      id: "liability",
      heading: "Limits on liability",
      blocks: [
        "Nothing in these Terms limits liability that cannot be limited under Pakistani law, such as liability for fraud.",
        "Otherwise, we are not liable for indirect or consequential losses, such as lost profits, lost sales, lost data you could have backed up, or damage to reputation. Our total liability to you for all claims in any 12-month period is limited to the commission you paid us in the 12 months before the event giving rise to the claim, or PKR 50,000 if that is higher.",
      ],
    },
    {
      id: "indemnity",
      heading: "Your responsibility for claims",
      blocks: [
        "If a third party — for example a shopper, a brand owner or an authority — brings a claim against us because of your products, your content, your dealings with customers or your breach of these Terms, you agree to cover our reasonable losses and costs arising from that claim. We will tell you about the claim promptly and let you take part in the response.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      blocks: [
        "We may update these Terms as the Services and the law change. For material changes we will give at least 30 days' notice by email or in the console. If you keep using the Services after the change takes effect, the new Terms apply. If you do not agree, you can close your account before then.",
      ],
    },
    {
      id: "law",
      heading: "Governing law and disputes",
      blocks: [
        "These Terms are governed by the laws of the Islamic Republic of Pakistan. Before starting any formal proceedings, both sides agree to try to settle a dispute in good faith by email and, if needed, a meeting, for at least 30 days. If it is not resolved, the courts at [COURT CITY — placeholder, to be confirmed], Pakistan, will have exclusive jurisdiction.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      blocks: [`Questions about these Terms can be sent to ${email}.`],
    },
  ],
};
