import { terms } from "./terms";
import { merchantAgreement } from "./merchant-agreement";
import { privacy } from "./privacy";
import { acceptableUse } from "./acceptable-use";
import { commissionAndRefunds } from "./commission-and-refunds";
import { cookies } from "./cookies";

export type { Policy, PolicyBlock, PolicySection } from "./types";

export const policies = [
  terms,
  merchantAgreement,
  privacy,
  acceptableUse,
  commissionAndRefunds,
  cookies,
];

export function findPolicy(slug: string) {
  return policies.find((policy) => policy.slug === slug);
}
