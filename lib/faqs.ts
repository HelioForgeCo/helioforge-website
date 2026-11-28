export type Faq = {
  question: string;
  answer: string;
  topic: "Pricing" | "Payments" | "Store" | "Account";
};

export const faqs: Faq[] = [
  {
    topic: "Pricing",
    question: "Is Helioforge really free to start?",
    answer:
      "Yes. There is no setup fee, no monthly subscription and no card required to open a store. We charge a 5% commission only on merchandise from orders that were delivered and paid. If you never make a sale, you never pay us anything.",
  },
  {
    topic: "Pricing",
    question: "What exactly does the 5% apply to?",
    answer:
      "The price of the goods in an order after any discounts — the merchandise subtotal. Shipping charges, taxes and any payment fees you pass on to the shopper are excluded. Cancelled, undelivered, refused and refunded orders are not charged.",
  },
  {
    topic: "Payments",
    question: "Does Helioforge hold my money?",
    answer:
      "No. Cash on delivery is collected by your courier and settled to you under your courier agreement, and bank transfers and QR payments go straight into your own bank account. We never sit between you and your customer's money. Our commission is billed separately on a monthly statement.",
  },
  {
    topic: "Pricing",
    question: "How and when do I pay the commission?",
    answer:
      "At the start of each month we issue a statement listing every order that became delivered and paid in the previous month, the merchandise value and the 5% commission. You pay it by bank transfer within the due date shown on the statement, usually 15 days.",
  },
  {
    topic: "Payments",
    question: "How does the WhatsApp screenshot bot work?",
    answer:
      "At checkout, shoppers who choose bank transfer or QR see your account details and QR code. After paying, they send the screenshot to your store's WhatsApp number. The bot links the image to the right order and replies to the shopper; you review the proof and mark the order paid.",
  },
  {
    topic: "Store",
    question: "Can my store be in Urdu?",
    answer:
      "Yes. Every storefront supports English and Urdu, and the Urdu version uses a full right-to-left layout. Shoppers can switch languages, and you can write product names and descriptions in both.",
  },
  {
    topic: "Store",
    question: "Can I use my own domain?",
    answer:
      "Yes. Connect a domain you own, such as yourbrand.pk, from the Domains page in your console. The console shows the DNS records to add and checks them for you.",
  },
  {
    topic: "Store",
    question: "I don't keep stock. Can I dropship?",
    answer:
      "Yes. You can import products from a dropshipping supplier into your catalogue, set your own prices, and send supplier orders from the order screen when a customer buys. Your supplier's own terms still apply to those orders.",
  },
  {
    topic: "Account",
    question: "Can my team help run the store?",
    answer:
      "Yes. Invite staff and give each person a role, so packers see fulfilment, and only owners see finance and settings. You can also run more than one store from the same account.",
  },
  {
    topic: "Account",
    question: "What can I sell?",
    answer:
      "Physical goods that are legal to sell in Pakistan — fashion, home, beauty, electronics, tools, food and more. Some items, such as weapons, drugs and counterfeit goods, are never allowed. The Acceptable Use Policy has the full list.",
  },
  {
    topic: "Account",
    question: "Can I leave, and take my data with me?",
    answer:
      "Yes. There is no contract term. You can close your store whenever you like after paying any commission already owed, and export your customer list and records before you go. Statements stay available to download.",
  },
  {
    topic: "Store",
    question: "Will my store show up on Google?",
    answer:
      "Every store ships with a sitemap, structured product data and a product feed. You can verify your store in Google Search Console from the console, and use the AI helper to draft titles and descriptions. Rankings are never guaranteed, but the groundwork is done for you.",
  },
];
