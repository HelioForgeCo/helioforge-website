import Link from "next/link";
import { policies } from "@/content/legal";
import { signInUrl, signUpUrl, site } from "@/lib/site";
import { Mark } from "./mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link href="/" className="brand brand--on-dark" aria-label="Helioforge home">
            <Mark size={34} />
            <span className="brand__name">Helioforge</span>
          </Link>
          <p>
            Online stores for Pakistan&apos;s physical-goods brands. Free to launch, 5% only on
            delivered and paid merchandise.
          </p>
          <a href={signUpUrl} className="btn btn--primary btn--sm">
            Start your store free
          </a>
        </div>
        <nav aria-label="Product" className="site-footer__col">
          <h2>Product</h2>
          <ul>
            <li>
              <Link href="/features">Features</Link>
            </li>
            <li>
              <Link href="/pricing">Pricing</Link>
            </li>
            <li>
              <Link href="/how-it-works">How it works</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <a href={signInUrl}>Merchant sign in</a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Company" className="site-footer__col">
          <h2>Company</h2>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </nav>
        <nav aria-label="Legal" className="site-footer__col">
          <h2>Legal</h2>
          <ul>
            {policies.map((policy) => (
              <li key={policy.slug}>
                <Link href={`/legal/${policy.slug}`}>{policy.shortTitle}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container site-footer__base">
        <p>
          © {new Date().getFullYear()} {site.legalName}. Built in Pakistan.
        </p>
        <p>Prices and commissions are shown in Pakistani rupees.</p>
      </div>
    </footer>
  );
}
