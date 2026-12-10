import fs from "node:fs";
import lighthouse from "lighthouse";
import { createServer } from "node:net";
import { chromium } from "@playwright/test";

// Run against `npm run start`, never the development server.
const url = process.env.AUDIT_URL || "http://localhost:3000";
const portServer = createServer();
await new Promise((resolve) => portServer.listen(0, "127.0.0.1", resolve));
const { port } = portServer.address();
await new Promise((resolve) => portServer.close(resolve));
const browser = await chromium.launch({
  args: [`--remote-debugging-port=${port}`],
});
try {
  fs.mkdirSync("docs/audits", { recursive: true });
  fs.mkdirSync("test-results", { recursive: true });
  const result = await lighthouse(url, {
    port,
    output: "json",
    logLevel: "error",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
  });
  const { lhr } = result;
  const summary = {
    url,
    measuredAt: new Date().toISOString(),
    lighthouseVersion: lhr.lighthouseVersion,
    mode: "Lighthouse simulated mobile throttling, local production server",
    scores: Object.fromEntries(
      Object.entries(lhr.categories).map(([key, value]) => [key, value.score]),
    ),
    metrics: Object.fromEntries(
      [
        "first-contentful-paint",
        "largest-contentful-paint",
        "total-blocking-time",
        "cumulative-layout-shift",
        "speed-index",
      ].map((key) => [
        key,
        {
          value: lhr.audits[key].numericValue,
          display: lhr.audits[key].displayValue,
        },
      ]),
    ),
    findings: Object.values(lhr.audits)
      .filter((audit) => audit.score !== null && audit.score < 1)
      .map((audit) => ({
        id: audit.id,
        title: audit.title,
        score: audit.score,
        description: audit.description,
      })),
  };
  fs.writeFileSync(
    "docs/audits/lighthouse-summary.json",
    JSON.stringify(summary, null, 2) + "\n",
  );
  fs.writeFileSync("test-results/lighthouse-full.json", result.report);
  console.log(JSON.stringify(summary, null, 2));
} finally {
  await browser.close();
}
