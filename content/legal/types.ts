export type PolicyBlock = string | { list: string[] };

export type PolicySection = { id: string; heading: string; blocks: PolicyBlock[] };

export type Policy = {
  version: string;
  effectiveDate: string;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  sections: PolicySection[];
};

// Bump a policy's version and this date together when its text changes.
export const LEGAL_EFFECTIVE_DATE = "2026-12-01";
