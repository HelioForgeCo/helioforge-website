FROM node:22-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --frozen-lockfile
# Public URLs are inlined into the static pages at build time.
ARG NEXT_PUBLIC_SITE_ORIGIN=https://helioforge.co
ARG NEXT_PUBLIC_CONSOLE_ORIGIN=https://app.helioforge.co
ARG NEXT_PUBLIC_CONTACT_EMAIL=hello@helioforge.co
ARG NEXT_PUBLIC_CONTACT_WHATSAPP=
ENV NEXT_PUBLIC_SITE_ORIGIN=$NEXT_PUBLIC_SITE_ORIGIN \
    NEXT_PUBLIC_CONSOLE_ORIGIN=$NEXT_PUBLIC_CONSOLE_ORIGIN \
    NEXT_PUBLIC_CONTACT_EMAIL=$NEXT_PUBLIC_CONTACT_EMAIL \
    NEXT_PUBLIC_CONTACT_WHATSAPP=$NEXT_PUBLIC_CONTACT_WHATSAPP \
    NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN pnpm build

FROM caddy:2.10.2 AS runner
COPY --chown=root:root Caddyfile /etc/caddy/Caddyfile
COPY --from=builder --chown=root:root /app/out /srv
# Files stay root-owned and read-only to the server user; :8080 needs no privileges.
ENV XDG_DATA_HOME=/tmp/caddy-data XDG_CONFIG_HOME=/tmp/caddy-config
USER 10001:10001
EXPOSE 8080
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
