# Validation report

## Vercel preparation update

The hosted API now uses shared Upstash Redis for expiring sessions, atomic stock reservations, idempotency records and rate limits. This supersedes the single-process deployment limitation documented in the original report below. Vercel fails closed if storage credentials are missing; local development retains the memory fallback. Sixteen tests passed including two opt-in real-Redis integration tests for concurrent writers, duplicate retries, stock limits and session isolation. Run these with `RUN_REDIS_TESTS=1` and a local ignored `.env.local` containing the integration credentials. No Android tests were rerun.

Validation date: 9 December 2026. Local Windows environment, Node.js 24, npm, Next.js production build. This document distinguishes tested behavior from publication readiness.

## Automated checks

- ESLint: passed, no warnings.
- TypeScript strict mode: passed.
- Vitest: 14 tests passed across cart rules, stock transactions, conflict/idempotency behavior, isolated sessions, expiry and rate limits.
- Production build: passed. Static content routes and seven generated case studies; dynamic Node API route.
- Playwright: nine browser tests passed in Chromium (20.0 seconds). Includes local navigation/fragment integrity, complete offline conflict recovery, POS stock limits and receipts, search/filter/empty states, real API response codes, mobile menu, keyboard skip link, Escape behavior, reduced motion, all case-study routes, canonical metadata, malformed/oversized/cross-origin API rejection and generated SEO assets.
- Homepage overflow checked at 360, 768 and 1440px. Additional content pages checked at 360px.
- Axe automated scans of homepage, lab and content routes: no violations in the tested WCAG rule sets. The final suite includes WCAG 2.1 A accessible-name checks in addition to AA rules.
- No homepage browser console errors in the test session.
- npm dependency audit after installation: zero reported vulnerabilities.

## Performance measurements

Machine-readable Lighthouse results live in `audits/`. The initial local simulated-mobile run recorded LCP 2.7s, CLS 0 and total blocking time 9.13s, with a performance score of 52. It detected an externally injected Kaspersky script and a 10-second unattributable main-thread task. This is not a clean measurement of the application bundle or deployed performance. System security settings were not changed.

The initial audit also identified accessible-name mismatches; brand and product controls now derive their accessible names from their content, the browser rule set was expanded, and mobile GSAP loading was removed. The audit runner now uses an isolated Playwright-managed Chromium instance. No injected third-party script was observed in the subsequent run. The initial result is retained for transparency.

Final local Lighthouse 13.7.0 simulated-mobile result:

| Measurement              | Result                                      |
| ------------------------ | ------------------------------------------- |
| Performance              | 91 / 100                                    |
| Accessibility            | 100 / 100                                   |
| Best practices           | 100 / 100                                   |
| SEO                      | 66 / 100 (intentional noindex release gate) |
| First contentful paint   | 0.914s                                      |
| Largest contentful paint | 0.914s                                      |
| Cumulative layout shift  | 0                                           |
| Total blocking time      | 368ms                                       |

The remaining performance findings include hydration/main-thread work and unused framework JavaScript. No claim of zero blocking time is made.

Indexing is intentionally disabled, so Lighthouse SEO scoring includes that release gate. Local HTTP is not evidence of production HTTPS configuration. These scores must not be presented as customer outcomes or field performance.

The final local run is within the brief's LCP ≤2.5s and CLS ≤0.1 targets. These are lab measurements, not deployed field guarantees. The INP ≤200ms goal remains **unverified**: Lighthouse TBT is not INP. Repeat performance checks on the approved HTTPS deployment; field INP needs real interaction samples after a privacy-approved collection plan.

## Limits and release gates

- Chromium browser coverage only; Safari, Firefox, real devices, screen-reader testing and manual accessibility review remain recommended before release.
- Automated checks are not full WCAG 2.2 AA certification.
- Production service needs a single Node process for the current ephemeral demo store. Multi-instance durability and distributed rate limits are not implemented.
- CSP is a static-rendering-compatible baseline that permits inline scripts/styles; it is not a strict nonce/hash policy.
- Client evidence, CV, contact details, exact education awards, canonical domain and deployment permission remain pending. See `CONTENT_APPROVALS.md`.
- No live deployment, original product repository verification, customer measurements or actual payment tests were performed.

## Reproduce

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
# In a separate terminal, run npm run start before the performance audit:
npm run audit:performance
```

The local browser suite generates screenshots at the three requested widths and retains traces on failures. Tests and documented results belong to this repository's demonstration; they do not validate an unspecified production Distro or POS deployment.
