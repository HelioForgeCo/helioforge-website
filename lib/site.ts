// NEXT_PUBLIC_* values are inlined when the site is built, so set them as build arguments.
function origin(value: string | undefined, fallback: string) {
  const raw = value?.trim() || fallback;
  try {
    return new URL(raw).origin;
  } catch {
    return fallback;
  }
}

const whatsappDigits = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "").replace(/\D/g, "");

export const site = {
  name: "Helioforge",
  legalName: "Helioforge Commerce",
  tagline: "Ecommerce for Pakistan's physical-goods brands",
  description:
    "Launch a bilingual online store free. Cash on delivery, bank transfer and QR payments verified on WhatsApp, order management and Markaz dropshipping. Pay 5% only on delivered and paid merchandise.",
  origin: origin(process.env.NEXT_PUBLIC_SITE_ORIGIN, "https://helioforge.co"),
  consoleOrigin: origin(process.env.NEXT_PUBLIC_CONSOLE_ORIGIN, "https://app.helioforge.co"),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "hello@helioforge.co",
  whatsapp: whatsappDigits.length >= 10 ? whatsappDigits : null,
  commissionRate: 0.05,
} as const;

export const signUpUrl = `${site.consoleOrigin}/register`;
export const signInUrl = `${site.consoleOrigin}/login`;

export function whatsappUrl(text?: string) {
  if (!site.whatsapp) return null;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${site.whatsapp}${query}`;
}

export function formatWhatsapp(digits: string) {
  // 92 300 1234567 reads the way Pakistani numbers are usually written.
  if (digits.startsWith("92") && digits.length === 12) {
    return `+92 ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

export const primaryNav = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
] as const;

export function absoluteUrl(path: string) {
  return new URL(path, site.origin).toString();
}
