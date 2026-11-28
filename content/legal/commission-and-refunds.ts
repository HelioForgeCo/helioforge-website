import { LEGAL_EFFECTIVE_DATE, type Policy } from "./types";
import { site } from "@/lib/site";

const email = site.email;

export const commissionAndRefunds: Policy = {
  version: "1.0",
  effectiveDate: LEGAL_EFFECTIVE_DATE,
  slug: "commission-and-refunds",
  title: "Commission & Refund Policy",
  shortTitle: "Commission & Refunds",
  summary:
    "Exactly how the 5% commission is calculated, when it is charged, how statements and payment work, and how returns and refunds are credited.",
  sections: [
    {
      id: "summary",
      heading: "In short",
      blocks: [
        {
          list: [
            "Opening and running a store has no setup fee and no monthly fee.",
            "We charge 5% of the merchandise actually paid for, after discounts, on delivered orders only.",
            "Shipping charges and taxes are never included in the commission.",
            "Cancelled, refused and undelivered orders cost nothing, and commission is reversed when you refund.",
            "Applicable taxes on our commission are added where the law requires.",
            "You receive one statement per store each month and pay it by bank transfer.",
          ],
        },
      ],
    },
    {
      id: "chargeable",
      heading: "When an order is chargeable",
      blocks: [
        "An order becomes chargeable when it is both:",
        {
          list: [
            "delivered — the courier or your own delivery records show it was handed to the customer, or you mark it delivered; and",
            "paid — for cash on delivery, the courier has recorded the cash as collected; for bank transfer or QR, you have confirmed the payment in the console.",
          ],
        },
        "Orders are counted in the month they first meet both conditions.",
      ],
    },
    {
      id: "basis",
      heading: "What the 5% is calculated on",
      blocks: [
        "The commission is 5% of the merchandise value of the chargeable order: the price of the goods the customer paid for, after any product or order discounts you applied.",
        "The following are excluded from the merchandise value:",
        {
          list: [
            "shipping and delivery charges you collect from the customer;",
            "sales tax and any other taxes included in or added to the order;",
            "cash on delivery or payment handling charges passed on to the customer, where shown separately.",
          ],
        },
        "For example, a delivered and paid order of Rs 10,000 of goods with Rs 300 delivery is charged Rs 500 (5% of Rs 10,000). A cash on delivery order that is never delivered costs Rs 0. If a charged order is returned and refunded, its commission is reversed on your next statement.",
        "Taxes that apply to our commission itself, such as sales tax on services where we are required to charge it, may be added to your statement and will be shown separately.",
      ],
    },
    {
      id: "partial",
      heading: "Partial deliveries, exchanges and part refunds",
      blocks: [
        {
          list: [
            "If only part of an order is delivered and paid, commission is charged only on the items delivered and paid.",
            "If you refund part of an order, the commission is reduced in proportion to the merchandise refunded.",
            "An exchange for an item of the same price creates no extra commission. If the customer pays a difference, commission applies only to the extra amount.",
          ],
        },
      ],
    },
    {
      id: "returns",
      heading: "Returns and refunds after commission is charged",
      blocks: [
        "If a chargeable order is later returned and you refund the customer, record the return and refund in the console. The commission for the refunded merchandise is credited on your next statement.",
        "Credits apply to returns and refunds recorded within 60 days of the delivery date. After that, the order is treated as final for commission purposes unless the law requires you to accept the return, in which case let us know and we will credit it.",
        "Credits reduce future statements. If you close your store with an unused credit, we will refund it to your bank account within 30 days.",
      ],
    },
    {
      id: "statements",
      heading: "Monthly statements",
      blocks: [
        "In the first week of each month we issue a statement for each store covering the previous calendar month. It lists every chargeable order, its merchandise value, the commission, any credits for returns, any applicable taxes and the total due. Statements are available to download from the Finance section of your console.",
      ],
    },
    {
      id: "paying",
      heading: "Paying your statement",
      blocks: [
        "Pay the amount due by bank transfer to the account shown on the statement, using the statement reference, within 15 days of the statement date. Keep your transfer receipt in case we need to match the payment.",
        "If a statement remains unpaid after the due date, we will send a reminder. If it is still unpaid 15 days after the reminder, we may pause new orders on your store until it is settled. We do not charge late fees or interest. Persistent non-payment may lead to account closure and recovery of the amount owed.",
      ],
    },
    {
      id: "disputes",
      heading: "Questions and disputes",
      blocks: [
        `If you think a statement is wrong, for example because an order was marked delivered by mistake, email ${email} within 30 days of the statement date with the order numbers involved. We will review the courier records and your order history and reply within 10 business days. You only need to pay the undisputed part while we review it, and any correction will appear on your next statement.`,
      ],
    },
    {
      id: "refunds",
      heading: "Refunds of our charges",
      blocks: [
        "Because there are no subscription or setup fees, there is nothing to refund when you stop using Helioforge. Commission correctly charged on delivered and paid merchandise is not refundable, except through the return credits described above. If we charged you in error, we will credit or refund the full amount.",
      ],
    },
    {
      id: "customer-refunds",
      heading: "Refunds to your customers",
      blocks: [
        "Refunds to shoppers are your responsibility as the seller and are paid by you directly, under the return policy you publish on your store. Helioforge does not hold shopper payments and cannot issue refunds to shoppers on your behalf.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to pricing",
      blocks: [
        "We will give you at least 30 days' notice by email and in the console before any change to the commission rate or how it is calculated. Changes never apply to orders placed before the change takes effect.",
      ],
    },
  ],
};
