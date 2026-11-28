import { LEGAL_EFFECTIVE_DATE, type Policy } from "./types";
import { site } from "@/lib/site";

const email = site.email;

export const acceptableUse: Policy = {
  version: "1.0",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  slug: "acceptable-use",
  title: "Acceptable Use Policy",
  shortTitle: "Acceptable Use",
  summary:
    "What can and cannot be sold or done with Helioforge, so the platform stays safe and trusted by shoppers.",
  sections: [
    {
      id: "purpose",
      heading: "Why this policy exists",
      blocks: [
        "Shoppers trust a store more when they trust the platform it runs on. This policy sets out what is not allowed on Helioforge. It applies to every merchant, staff member and visitor, and forms part of the Terms of Service.",
      ],
    },
    {
      id: "prohibited-goods",
      heading: "Goods you may not sell",
      blocks: [
        {
          list: [
            "weapons, ammunition, explosives, fireworks and parts or instructions for making them;",
            "narcotics, psychotropic substances, drug paraphernalia, and prescription medicines or controlled pharmaceuticals without the licences required by law;",
            "alcohol, tobacco and vaping products where their sale is restricted or unlicensed;",
            "counterfeit goods, replicas sold as genuine, and items that infringe trademarks, copyrights or designs;",
            "stolen goods, or goods you do not have the right to sell;",
            "pirated software, media, game keys or accounts, and tools designed for hacking or unauthorised access;",
            "pornographic or sexually explicit material, and anything that exploits or sexualises minors;",
            "endangered wildlife, their parts, and products banned under wildlife protection laws;",
            "human remains, body parts, and items requiring medical certification that you do not hold;",
            "government documents, identity documents, uniforms or badges intended to deceive;",
            "gambling services, lottery tickets, and get-rich-quick or pyramid schemes;",
            "goods banned or restricted for import or sale in Pakistan, or sold without the approvals the law requires.",
          ],
        },
        "Helioforge is built for physical goods. Digital-only products, services and subscriptions need our written approval.",
      ],
    },
    {
      id: "conduct",
      heading: "Conduct that is not allowed",
      blocks: [
        {
          list: [
            "misleading listings, fake discounts, hidden charges or false claims about products, origin or delivery times;",
            "fake reviews, paid reviews that are not disclosed, or suppressing genuine negative reviews;",
            "impersonating another business, brand or person, or using a store name or domain designed to confuse shoppers;",
            "collecting payment for goods you do not intend to deliver, or asking shoppers to pay outside your store to avoid records;",
            "sending spam or bulk WhatsApp, SMS or email messages to people who have not agreed to receive them;",
            "hate speech, harassment, threats, or content that incites violence or discrimination;",
            "content that is unlawful under Pakistani law, including under the Prevention of Electronic Crimes Act 2016;",
            "uploading malware, phishing pages or code designed to harm shoppers or other merchants.",
          ],
        },
      ],
    },
    {
      id: "platform",
      heading: "Protecting the platform",
      blocks: [
        {
          list: [
            "do not try to access another merchant's store, data or account;",
            "do not probe, scan or test our systems for vulnerabilities without our written permission — report suspected issues to us instead;",
            "do not overload the Services, for example with automated scraping or traffic floods;",
            "do not resell, sublicense or white-label the Services without an agreement with us;",
            "do not use the Services to avoid commission, for example by taking orders through your store and completing them elsewhere.",
          ],
        },
      ],
    },
    {
      id: "enforcement",
      heading: "What happens if the policy is broken",
      blocks: [
        "Depending on how serious the problem is, we may ask you to fix it, remove a listing or content, limit features, suspend your store, or close your account. Where there is a risk to shoppers or a legal obligation, we may act immediately and may report the matter to the relevant authorities. Otherwise we will normally contact you first and give you a reasonable chance to put things right.",
      ],
    },
    {
      id: "report",
      heading: "Reporting a problem",
      blocks: [
        `If you see a store or listing that breaks this policy, or believe your intellectual property is being infringed, email ${email} with the store address, a description of the issue and any evidence. We review every report.`,
      ],
    },
  ],
};
