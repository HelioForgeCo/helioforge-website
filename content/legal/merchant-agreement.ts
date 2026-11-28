import { LEGAL_EFFECTIVE_DATE, type Policy } from "./types";
import { site } from "@/lib/site";

const email = site.email;
const us = site.legalName;

export const merchantAgreement: Policy = {
  version: "1.0",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  slug: "merchant-agreement",
  title: "Merchant Agreement",
  shortTitle: "Merchant Agreement",
  summary:
    "What you agree to when you sell on Helioforge: your responsibilities as the seller, how payments and commission work, and how we handle your customers' data.",
  sections: [
    {
      id: "scope",
      heading: "Scope",
      blocks: [
        `This Merchant Agreement is between ${us} and the business that opens a store on Helioforge ("Merchant", "you"). It adds to the Terms of Service and applies from the moment you create a store. The Commission & Refund Policy, Acceptable Use Policy and Privacy Policy form part of it.`,
      ],
    },
    {
      id: "seller",
      heading: "You are the seller",
      blocks: [
        "You are the seller of record for every order placed in your store. You set your prices, discounts, delivery charges and return terms, and you are responsible for:",
        {
          list: [
            "accurate product listings, including price, size, material, condition, images and stock availability;",
            "delivering what was ordered, on time and in the condition described;",
            "publishing clear return, exchange and refund terms on your store and honouring them;",
            "answering customer questions and complaints promptly and courteously;",
            "complying with consumer protection laws that apply to you, including provincial consumer protection laws, and with product labelling, safety and import rules;",
            "registering your business and paying income tax, sales tax and any other taxes due on your sales.",
          ],
        },
        "Helioforge does not take ownership of, inspect or store your goods, and is not a party to the sale between you and your customer.",
      ],
    },
    {
      id: "payments",
      heading: "Payments from your customers",
      blocks: [
        "Helioforge does not collect or hold money on your behalf. Depending on the methods you enable:",
        {
          list: [
            "Cash on delivery is collected by your courier and settled to you under your own agreement with that courier.",
            "Bank transfer and QR payments are made by shoppers directly into the bank account or wallet you configure. You are responsible for making sure those details are correct and belong to you.",
            "The WhatsApp payments assistant receives screenshots from shoppers and attaches them to the matching order. A screenshot is not proof that money has arrived. You must check your bank account before you mark an order paid, and you are responsible for any goods you release against a fake or reversed payment.",
          ],
        },
        "If we add an integrated payment provider in the future, it will be offered under separate terms that you will be asked to accept.",
      ],
    },
    {
      id: "commission",
      heading: "Commission and statements",
      blocks: [
        "In return for the Services you pay a commission of 5% on the merchandise value of orders that are both delivered and paid, as defined in the Commission & Refund Policy. Shipping charges and taxes are excluded. We issue a monthly statement and you pay it by the due date shown.",
        "You must record order outcomes honestly. Marking delivered and paid orders as cancelled or returned to avoid commission, or moving sales off the platform after taking the order through your store, is a serious breach of this agreement.",
      ],
    },
    {
      id: "dropship",
      heading: "Dropshipping and suppliers",
      blocks: [
        "If you import products from Markaz or another supplier, you remain the seller to your customer. You must check imported listings for accuracy, and you are responsible for orders you place with suppliers, including paying them on their terms. Helioforge passes order information to the supplier at your instruction and is not responsible for the supplier's stock, quality, pricing or delivery.",
      ],
    },
    {
      id: "marketing",
      heading: "Marketing, messaging and tracking",
      blocks: [
        "You may connect tools such as Meta Pixel, Google Search Console, product feeds and analytics. If you do, you are responsible for telling shoppers about them in your store policies and for obtaining any consent the law requires.",
        "You may only send marketing messages by email, SMS or WhatsApp to customers who have agreed to receive them, and you must honour opt-outs. Order and payment updates are allowed without marketing consent.",
      ],
    },
    {
      id: "data",
      heading: "Your customers' data",
      blocks: [
        "For the personal data of your shoppers — names, phone numbers, addresses and order history — you decide why and how it is used, and Helioforge processes it on your behalf. We will:",
        {
          list: [
            "use it only to provide the Services to you and your shoppers, to keep the platform secure, and as required by law;",
            "not sell it, and not use it to market other merchants' products to your customers;",
            "protect it with appropriate technical and organisational security measures and limit staff access to those who need it;",
            "use reputable sub-processors (such as hosting, email and messaging providers) under obligations of confidentiality and security;",
            "tell you without undue delay if we become aware of a security breach affecting your customers' data;",
            "help you respond to customer requests to access or correct their data;",
            "delete or return the data when you close your store, subject to the retention periods in the Privacy Policy.",
          ],
        },
        "You must have a lawful reason to collect each piece of customer data, keep your store's privacy notice accurate, and only give staff the access they need.",
      ],
    },
    {
      id: "staff",
      heading: "Staff and multiple stores",
      blocks: [
        "You can invite staff and assign roles. You are responsible for their actions in the console and for removing access when someone leaves. If you run several stores from one account, this agreement applies to each store separately, and commission is calculated per store.",
      ],
    },
    {
      id: "domains",
      heading: "Domains and branding",
      blocks: [
        "If you connect a custom domain, you remain its owner and are responsible for renewing it and keeping the DNS records we provide in place. You may not use a domain, store name or logo that infringes someone else's trademark or impersonates another business.",
        "We may mention your store's name and public storefront as an example of a Helioforge store only with your permission, which you can withdraw at any time.",
      ],
    },
    {
      id: "termination",
      heading: "Ending the agreement",
      blocks: [
        "This agreement continues until your store is closed. You can close your store at any time. We can close it as described in the Terms of Service. On closure, your storefront goes offline, any commission already earned becomes payable on your final statement, and you can request an export of your data for 30 days.",
      ],
    },
    {
      id: "general",
      heading: "General",
      blocks: [
        "Sections on liability, governing law and disputes in the Terms of Service apply to this agreement. If any part of this agreement cannot be enforced, the rest still applies. You may not transfer this agreement without our written consent; we may transfer it to a successor business that takes over the Services and will tell you if we do.",
        `Questions about this agreement can be sent to ${email}.`,
      ],
    },
  ],
};
