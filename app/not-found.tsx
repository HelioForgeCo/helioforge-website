import Link from "next/link";
import { Mark } from "@/components/mark";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <Mark size={64} />
        <p className="eyebrow" style={{ marginTop: 24 }}>
          404
        </p>
        <h1 className="display">This page wandered off</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          The link may be old or mistyped. Try one of these instead.
        </p>
        <div className="page-intro__actions">
          <Link href="/" className="btn btn--primary">
            Go home
          </Link>
          <Link href="/features" className="btn btn--ghost">
            See features
          </Link>
        </div>
      </div>
    </section>
  );
}
