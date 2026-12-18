# Helioforge website

Marketing site for Helioforge Commerce at `helioforge.co`. The merchant console lives at
`app.helioforge.co` in the [`HelioForgeCo/helioforge`](https://github.com/HelioForgeCo/helioforge)
monorepo.

Next.js 15 / React 19, fully static (`output: "export"`), served by Caddy. The hero is a
`three` + `@react-three/fiber` scene loaded on demand over a static SVG poster.

## Requirements

Node.js 22.13+ (22 LTS) or 24+, pnpm 9.12.

## Run locally

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The dev server runs on http://localhost:3002. To preview the production output:

```bash
pnpm build
pnpm start
```

`pnpm start` serves `out/` on port 3002 with the same URL lookups as the Caddyfile.

## Configuration

Values are inlined at build time (see `.env.example`):

| Variable                       | Default                     | Used for                                |
| ------------------------------ | --------------------------- | --------------------------------------- |
| `NEXT_PUBLIC_SITE_ORIGIN`      | `https://helioforge.co`     | Canonical URLs, sitemap, Open Graph     |
| `NEXT_PUBLIC_CONSOLE_ORIGIN`   | `https://app.helioforge.co` | Sign up (`/register`), sign in links    |
| `NEXT_PUBLIC_CONTACT_EMAIL`    | `hello@helioforge.co`       | mailto links, policies, structured data |
| `NEXT_PUBLIC_CONTACT_WHATSAPP` | empty                       | wa.me link; hidden when empty           |

## Checks

```bash
pnpm check
```

Runs ESLint with zero warnings, Prettier, strict TypeScript and the static build.

## Docker

```bash
docker build -t helioforge-website .
docker run --rm -p 8080:8080 helioforge-website
```

The image builds with Node, then serves `out/` from read-only `caddy:2.10.2` on port 8080 as
uid 10001. `/_next/static/*` is cached for a year as immutable; HTML is revalidated on every
request. Pass the variables above as `--build-arg`.

## Content

- Pages: `app/` (home, features, pricing, how it works, FAQ, about, contact, legal).
- Policies: `content/legal/*.ts`, each with a `version` and `effectiveDate`. Every policy page
  is labeled as a draft. Confirm the court venue in the Terms and obtain legal approval
  before publishing final policies and effective dates.
- FAQ: `lib/faqs.ts` (also emitted as FAQPage structured data).
- Brand: the original sun-and-hexagon mark in `public/brand/`, yellow `#F4CE38` with charcoal
  `#22211C` text on it, warm neutrals, Plus Jakarta Sans.
