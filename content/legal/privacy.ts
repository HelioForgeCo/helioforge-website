import { LEGAL_EFFECTIVE_DATE, type Policy } from "./types";
import { site } from "@/lib/site";

const email = site.email;
const us = site.legalName;

export const privacy: Policy = {
  version: "1.0",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  slug: "privacy",
  title: "Privacy Policy",
  shortTitle: "Privacy Policy",
  summary:
    "What personal data Helioforge collects, why we use it, who we share it with, how long we keep it and the choices you have.",
  sections: [
    {
      id: "who",
      heading: "Who we are",
      blocks: [
        `${us} runs the Helioforge website, merchant console and storefront platform. This policy explains how we handle personal data about merchants and their staff, visitors to our website, and people who contact us. You can reach us about privacy at ${email}.`,
        "When you shop in a store built on Helioforge, the merchant who runs that store decides how your data is used, and their own privacy notice applies. We process shopper data on the merchant's behalf, as described in the Merchant Agreement.",
      ],
    },
    {
      id: "collect",
      heading: "What we collect",
      blocks: [
        "From merchants and their staff:",
        {
          list: [
            "account details — name, email address, phone number, password (stored only as a secure hash) and two-step verification settings;",
            "business details — store name, business address, tax registration where provided, logo and the bank account or wallet details you choose to show shoppers;",
            "usage and security data — sign-in times, IP address, device and browser type, and actions taken in the console, kept to protect your account and investigate problems;",
            "billing records — monthly statements, commission payments and related correspondence;",
            "messages you send to our support team.",
          ],
        },
        "From visitors to helioforge.co: the pages you view and basic technical data that our servers log automatically, such as IP address, browser type and the referring page. Our marketing website does not use advertising cookies.",
        "On behalf of merchants, about their shoppers: name, phone number, delivery address, email address if given, order history, payment method, payment screenshots sent through the WhatsApp payments assistant, and messages exchanged with the store.",
      ],
    },
    {
      id: "use",
      heading: "How we use it",
      blocks: [
        {
          list: [
            "to create and run your account and store, and to provide the features you turn on;",
            "to calculate commission and issue statements;",
            "to send service messages, such as security alerts, statements and notices of changes to our terms;",
            "to keep the platform secure, detect fraud and abuse, and enforce our policies;",
            "to understand how features are used so we can improve them, using aggregated or de-identified data where possible;",
            "to send product news to merchants, which you can unsubscribe from at any time;",
            "to comply with the law and respond to lawful requests from authorities.",
          ],
        },
        "We rely on the need to perform our contract with you, our legitimate interests in running a secure and useful service, your consent where we ask for it, and our legal obligations.",
      ],
    },
    {
      id: "ai",
      heading: "AI features",
      blocks: [
        "When you use AI help, for example to draft SEO titles and product descriptions, we send the relevant product information to our AI model provider to generate a suggestion. We do not send shopper personal data for this purpose, and we do not allow the provider to use your content to train its models where that option is available to us.",
      ],
    },
    {
      id: "share",
      heading: "Who we share it with",
      blocks: [
        "We do not sell personal data. We share it only with:",
        {
          list: [
            "service providers who help us run Helioforge — cloud hosting, databases, email delivery, WhatsApp Business messaging (Meta), error monitoring and AI model providers — under contracts that require them to protect it;",
            "services you choose to connect, such as Google Search Console, Meta Pixel, a dropshipping supplier, couriers or a domain provider, which receive the data needed for that connection;",
            "professional advisers, such as lawyers and accountants, where needed;",
            "authorities, when the law requires it or to protect the rights, property or safety of our users or the public;",
            "a buyer or successor if our business is sold or reorganised, who must keep this policy's protections in place.",
          ],
        },
      ],
    },
    {
      id: "transfers",
      heading: "Where data is stored",
      blocks: [
        "Some of our service providers store or process data outside Pakistan. When that happens we choose providers with strong security practices and contractual safeguards, and we will follow any data localisation or transfer rules that apply to us under Pakistani law.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      blocks: [
        {
          list: [
            "Merchant account data: for as long as the account is open, then up to 2 years in case of disputes, unless you ask us to delete it sooner and we have no legal reason to keep it.",
            "Commission statements and billing records: for the period required by tax and accounting law, normally at least 6 years.",
            "Shopper order data: for as long as the merchant keeps their store, then deleted or returned to the merchant within 90 days of closure, except where we must keep it by law.",
            "Payment screenshots: for as long as the related order is kept by the merchant.",
            "Server and security logs: usually up to 12 months.",
          ],
        },
      ],
    },
    {
      id: "security",
      heading: "Security",
      blocks: [
        "We use encryption in transit, hashed passwords, access controls by role, isolation between stores, regular backups and monitoring. No system is perfectly secure, so we also ask you to use a strong password, enable two-step verification and give staff only the access they need. If a breach is likely to put you at risk, we will tell you without undue delay.",
      ],
    },
    {
      id: "rights",
      heading: "Your choices and rights",
      blocks: [
        `You can see and update most of your account information in the console. You can also email ${email} to ask for a copy of your data, to correct or delete it, to object to a use of it, or to withdraw consent. We will reply within 30 days. If you are a shopper, please contact the store first; we will help the merchant respond.`,
        "You can unsubscribe from product news using the link in each email. Service messages, such as security alerts and statements, are part of running your account.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      blocks: [
        "Helioforge is for businesses and is not directed at children. Merchant accounts must be opened by people aged 18 or over.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      blocks: [
        "We will update this policy when our practices or the law change, including when Pakistan's data protection legislation comes into force. We will post the new version here with its date and tell merchants about significant changes by email or in the console.",
      ],
    },
  ],
};
