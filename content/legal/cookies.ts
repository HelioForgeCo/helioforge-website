import { LEGAL_EFFECTIVE_DATE, type Policy } from "./types";
import { site } from "@/lib/site";

const email = site.email;

export const cookies: Policy = {
  version: "1.0",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  slug: "cookies",
  title: "Cookie Policy",
  shortTitle: "Cookie Policy",
  summary:
    "Which cookies and similar technologies Helioforge uses on this website, in the merchant console and on storefronts, and how to control them.",
  sections: [
    {
      id: "what",
      heading: "What cookies are",
      blocks: [
        "Cookies are small text files a website stores in your browser. Similar technologies include local storage and tracking pixels. They can be essential for a site to work, or used to remember preferences, measure visits or show advertising.",
      ],
    },
    {
      id: "website",
      heading: "On helioforge.co",
      blocks: [
        "This marketing website uses essential cookies only — those needed to deliver pages securely. It does not use analytics or advertising cookies, which is why we do not show a cookie consent banner. If that ever changes, we will update this policy first and ask for your consent where the law requires it.",
      ],
    },
    {
      id: "console",
      heading: "In the merchant console",
      blocks: [
        "The console at our app address uses strictly necessary cookies to keep you signed in, protect forms against cross-site request forgery, and remember security choices such as a trusted device. These cookies are required for the console to work and cannot be switched off. They expire when you sign out or after a limited time.",
      ],
    },
    {
      id: "storefronts",
      heading: "On storefronts",
      blocks: [
        "Storefronts built on Helioforge use necessary cookies and local storage to remember the shopper's cart, chosen language (English or Urdu), and checkout progress. They may also store data so the store can work offline as an installable app.",
        "Merchants can choose to add third-party tools to their store, such as Meta Pixel or analytics. These tools may set their own cookies to measure visits and advertising. The merchant decides whether to use them and is responsible for explaining them in the store's own policies and for obtaining any consent required.",
      ],
    },
    {
      id: "control",
      heading: "How to control cookies",
      blocks: [
        "You can block or delete cookies in your browser settings. If you block necessary cookies, the console and store carts will not work correctly. Most browsers also let you send a request not to be tracked, and you can manage advertising preferences directly with providers such as Meta and Google.",
      ],
    },
    {
      id: "contact",
      heading: "Questions",
      blocks: [`If you have questions about cookies on Helioforge, email ${email}.`],
    },
  ],
};
