import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { signUpUrl } from "@/lib/site";

export function PageIntro({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-intro">
      <div className="container page-intro__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display">{title}</h1>
        <p className="lede">{lede}</p>
        {children ? <div className="page-intro__actions">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  id,
  align = "start",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={`section-heading section-heading--${align} reveal`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  );
}

export function CheckList({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`check-list ${className ?? ""}`}>
      {items.map((item, i) => (
        <li key={i}>
          <span className="check-list__icon" aria-hidden="true">
            <Check size={14} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-link">
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function CtaBand({
  title = "Open your store this week\u00a0— pay nothing until orders are delivered and paid",
}: {
  title?: string;
}) {
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="container">
        <div className="cta-band__panel reveal">
          <h2 id="cta-band-title">{title}</h2>
          <p>No setup fee. No monthly fee. 5% only on delivered and paid merchandise.</p>
          <div className="cta-band__actions">
            <a href={signUpUrl} className="btn btn--dark btn--lg">
              Start your store free
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href="/contact" className="btn btn--outline-dark btn--lg">
              Talk to us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe once "<" is escaped so it cannot close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function revealDelay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
