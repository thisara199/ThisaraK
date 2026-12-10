# Thisara K Rupasinghe — engineering portfolio

A Next.js App Router portfolio developed from all eight pages of `Thisara_T3_Portfolio_Development_Brief.pdf`. The primary identity is **Senior Software Engineer**. The supplied image inspired the palette, not the layout or professional claims.

## Run locally

Use Node.js 24 and npm. The lockfile records the tested dependency versions.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No secrets, cloud accounts or database setup are required.

For the production build:

```sh
npm run build
npm run start
```

## What works

- Editorial homepage, original animated system illustration, responsive navigation, section links and persistent motion controls.
- Seven project routes, searchable/filterable discovery, career overview, contact/CV availability page and engineering lab.
- Distro: browser-local offline queue simulation, real server validation, isolated stock sessions, version conflict recovery, idempotent retries, and simulated invoice/dispatch steps.
- POS: synthetic product catalog, category filters, cart quantity controls, stock limits, integer-cent totals, local inventory updates and receipt preview. No payment processing.
- Interactive architecture with explicit implemented/proposed boundaries, real API response playground, and accessible sortable/searchable inventory.
- General WordPress/CSP rollout playbook, an AI-assisted implementation explanation and change log.
- Static rendering for content routes, canonical metadata, social preview PNG, sitemap, robots, security headers and CI configuration.

## Project structure

```text
app/          Routes, metadata, CSS tokens and API endpoint
components/   Shared navigation, visual system, motion and gallery
features/     Distro, POS, architecture and lab interactions
content/      Typed career and project content
lib/          Cart rules, process-local transaction store and rate limiter
tests/        Vitest unit cases and Playwright browser journeys
scripts/      Reproducible Lighthouse audit
docs/         Specification mapping, approval register and validation
public/       Reserved for owner-approved assets and CV
```

Content pages are server components. Client components are limited to interaction boundaries. GSAP is dynamically imported only on desktop and when motion is allowed. The visual content remains present without animation; no scroll hijacking or heavy 3D runtime is used. Custom CSS implements the design system over Tailwind's base pipeline.

## Verify

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts the production server if none is running. On this Windows machine, the server process sometimes outlives Playwright's teardown; starting `npm run start` yourself lets tests reuse it. CI runs on Linux. Screenshots, traces and the HTML report are generated under `test-results/` and `playwright-report/` (ignored by Git).

Run `npm run audit:performance` with the production server running. Read `docs/VALIDATION.md` for measured results and their limitations. Browser coverage is Chromium; automated accessibility checks do not establish full WCAG conformance.

## Content and privacy

Career dates and employer spellings, including **AP Constract**, were confirmed during development. The CV, exact education awards, contact links, original product evidence and client-specific disclosure permissions are still missing. `docs/CONTENT_APPROVALS.md` records these release gates.

The contact page intentionally does not collect submissions, claim successful delivery, invent an email address or link to a nonexistent CV. Add a real download only after the approved file is supplied. There is no analytics, real customer data, actual payment integration or production database connection.

## Demo backend boundaries

`POST /api/demo/orders` accepts `reset`, `read` and `reserve` operations. Sessions expire after 30 minutes. Request bodies are limited to 2 KiB and quantities to whole numbers from 1 to 24. The endpoint checks origin and content type, bounds session memory, rejects stale versions, and rate-limits the whole process to 60 requests/minute. It does not trust client-controlled forwarding headers as an identity source.

On Vercel, compare-and-write operations use atomic Lua scripts in shared Upstash Redis. Local development without Redis configuration retains the synchronous in-memory implementation. A session identifier is an unguessable capability to synthetic data, not an authenticated user account. Hosted session state, idempotency receipts and rate limits are shared across instances and expire automatically. The local memory fallback loses sessions on restart. Vercel refuses to use that fallback if storage is missing. Real authentication, role authorization, tenant isolation, native mobile synchronization and reporting remain proposed boundaries.

The POS is entirely local. Prices and stock are not protected against browser editing, because it is explicitly a sandbox; a commerce backend must recalculate and authorize all operations.

## Security policy

The portfolio sets CSP, frame denial, MIME-sniffing protection, a referrer policy and restrictive browser permissions. There are no remote scripts, fonts or image dependencies. User-controlled input is rendered as text; no raw HTML injection or secret-bearing client configuration is used.

The current static-rendering-compatible CSP allows inline scripts/styles for Next.js hydration and animation. It is a baseline policy, not a strict XSS mitigation. If adding authenticated or sensitive surfaces, adopt per-request nonces (and their dynamic-rendering tradeoff) or a tested build-time hash strategy. Use HTTPS and deployment-level HSTS. Do not connect the public sandbox to business databases.

## Deployment

Vercel deployment was authorized by the owner. The project is `thisara-k/thisarak`, linked to the portfolio GitHub repository. Upstash Redis is provisioned on the free plan with automatic upgrades disabled. Deployment settings are in `vercel.json`.

To reproduce the deployment:

1. Complete the content/evidence review in `docs/CONTENT_APPROVALS.md`.
2. Set `SITE_URL` to the verified HTTPS canonical domain. Set `SITE_INDEXABLE=true` only when release is approved; rebuild to update static metadata and robots.
3. Run the full quality suite. Install dependencies using `npm ci`.
4. Deploy on Vercel with the linked Redis integration, which injects `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Alternatively use `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. A static export cannot run the demo API. A standalone Node service can still use the local memory fallback.
5. Recheck CSP, canonical URLs, API behavior, link integrity and responsiveness on the deployed origin. Repeat performance testing on clean devices; field INP is not established by this local audit.

`.env.example` contains non-secret configuration only. Keep local `.env` files out of source control.

Reference: [Next.js installation and runtime requirements](https://nextjs.org/docs/app/getting-started/installation) and [response header configuration](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers).
