export const person = {
  name: "Thisara K Rupasinghe",
  title: "Senior Software Engineer",
  tagline: "Engineering intelligent digital ecosystems.",
};

export const career = [
  {
    company: "Enine Arts LLC",
    date: "2024 — Present",
    role: "Senior WordPress & Full-Stack Engineer",
    description:
      "Enterprise WordPress engineering, custom themes and plugins, React interfaces, integrations, performance, maintenance and security.",
    detail: "Remote · USA",
  },
  {
    company: "Vicode Technology",
    date: "2022 — 2024",
    role: "Software Engineer",
    description:
      "React interfaces, state management, REST integrations, testing and CI/CD collaboration.",
    detail: "Web applications",
  },
  {
    company: "AP Constract",
    date: "2020 — 2022",
    role: "WordPress Developer",
    description:
      "Custom PHP and JavaScript solutions, WooCommerce, responsive websites and ongoing optimization.",
    detail: "Web & commerce",
  },
  {
    company: "Freelance",
    date: "2018 — Present",
    role: "Web & Software Developer",
    description:
      "Websites, e-commerce experiences and full-stack applications.",
    detail: "Independent work",
  },
];

export type Project = {
  slug: string;
  name: string;
  category: "Product engineering" | "Web engineering" | "Exploration";
  subtitle: string;
  description: string;
  tags: string[];
  kind: "distro" | "pos" | "web" | "concept";
  problem: string;
  constraints: string;
  implementation: string;
  tradeoffs: string;
  testing: string;
};
export const projects: Project[] = [
  {
    slug: "distro",
    name: "Distro",
    category: "Product engineering",
    subtitle: "From first order to final delivery.",
    description:
      "A connected distribution workflow. Explore order capture, offline recovery and inventory conflicts in a working sandbox.",
    tags: ["Distribution", "Web + mobile", "Offline workflows"],
    kind: "distro",
    problem:
      "Distribution workflows cross multiple boundaries: field sales, warehouse inventory, invoice preparation and dispatch. An order captured offline cannot assume stock is still available when it reconnects.",
    constraints:
      "This portfolio uses synthetic stock and an isolated, ephemeral server session. The original project repository, customer permission and deployed architecture have not been supplied.",
    implementation:
      "The browser queues a sample order while offline. On reconnect, a Next.js route validates the quantity and checks the inventory version in one synchronous server operation. A competing reservation returns a conflict without partially decrementing stock. The accepted reservation can advance through invoice and dispatch steps.",
    tradeoffs:
      "Optimistic concurrency makes conflicts visible rather than silently overselling. In-memory sessions are appropriate for this sandbox; a deployed distribution service needs durable database transactions, authenticated roles, tenant isolation and idempotency storage.",
    testing:
      "Unit tests cover stale versions, insufficient stock, duplicate requests, invalid quantities and session expiry. Browser tests exercise the offline-to-conflict-to-resolution journey.",
  },
  {
    slug: "retail-pos",
    name: "Retail POS",
    category: "Product engineering",
    subtitle: "A thoughtful checkout. Every time.",
    description:
      "Browse a sample catalog, build a basket and complete a simulated checkout with stock validation and a receipt.",
    tags: ["Retail", "State management", "Transaction design"],
    kind: "pos",
    problem:
      "A checkout interface should keep quantities, prices and stock consistent while staying easy to operate with a keyboard or touch.",
    constraints:
      "All products, prices and receipts are synthetic. There is no payment processing, tax advice, production stock connection or customer data.",
    implementation:
      "A pure TypeScript cart model validates integer quantities against stock. Totals use integer cents. Checkout creates an immutable receipt snapshot and deducts local stock in the same state transition.",
    tradeoffs:
      "A local sandbox is fast and private, but it cannot coordinate inventory across branches or devices. A production implementation would recalculate prices and authorize stock changes on the server.",
    testing:
      "Unit tests verify stock limits, invalid quantities, exact totals and empty checkout. Browser tests cover adding products, changing quantities and generating a receipt.",
  },
  {
    slug: "enterprise-web",
    name: "Enterprise web",
    category: "Web engineering",
    subtitle: "Reliability is a feature.",
    description:
      "An engineering playbook for careful WordPress maintenance, third-party integrations and staged security policy rollout.",
    tags: ["WordPress", "Security", "Performance"],
    kind: "web",
    problem:
      "Established websites rely on a mix of themes, plugins and third-party services. A security change that breaks a critical workflow is not a successful rollout.",
    constraints:
      "This is a general technical playbook. Client names, screenshots and specific contribution claims are withheld pending permission. It contains no customer infrastructure or confidential code.",
    implementation:
      "Inventory resource origins, define critical user journeys and run a report-only content security policy in staging. Classify violations before tightening policy. Test embeds, forms, checkout and editorial tools, then release gradually with a rollback path.",
    tradeoffs:
      "Strict policies reduce script execution risk, but legacy integrations may need replacement. An allowlist is a transition mechanism, not a substitute for output escaping, dependency updates and least privilege.",
    testing:
      "Check browser console reports, keyboard operation, integration behavior and production response headers. Keep an approved exception register and review it after each integration change.",
  },
  {
    slug: "hospitality",
    name: "Hospitality workspace",
    category: "Exploration",
    subtitle: "A clearer view of every stay.",
    description:
      "A proposed room calendar and booking workspace, with income and expense reporting.",
    tags: ["Booking", "Operations"],
    kind: "concept",
    problem:
      "Room availability, reservations and operational reporting benefit from a shared model of time and occupancy.",
    constraints:
      "Concept scope from the brief. Implementation status, role and outcomes require owner confirmation.",
    implementation:
      "Proposed design: a calendar with explicit booking intervals, collision validation and role-based access to reporting.",
    tradeoffs:
      "Date-only stays and time-based reservations require different rules. Time zones and overlapping edits need deliberate handling.",
    testing:
      "Proposed checks: overlapping stays, checkout boundaries, cancellation, access control and keyboard navigation.",
  },
  {
    slug: "warehouse",
    name: "Warehouse workspace",
    category: "Exploration",
    subtitle: "Give every movement a record.",
    description:
      "A proposed inventory workspace for traceable stock movements and reconciliation.",
    tags: ["Inventory", "Audit trails"],
    kind: "concept",
    problem:
      "A stock count alone cannot explain why inventory changed. Traceable movements make reconciliation possible.",
    constraints:
      "Concept scope only. No production status or business outcomes are asserted.",
    implementation:
      "Proposed design: an append-only stock movement ledger, validated transfers and explicit adjustments.",
    tradeoffs:
      "A ledger improves auditability but requires rules for reversals, duplicate requests and reconciliation.",
    testing:
      "Proposed checks: duplicate transfers, invalid quantities, unauthorized adjustments and negative stock.",
  },
  {
    slug: "commerce",
    name: "Commerce workspace",
    category: "Exploration",
    subtitle: "Catalog to checkout, connected.",
    description:
      "A proposed product catalog, cart and administrative experience.",
    tags: ["E-commerce", "Catalog"],
    kind: "concept",
    problem:
      "Catalog presentation and operational stock need a consistent contract across the shopping journey.",
    constraints:
      "Concept scope only; customer, launch status and actual implementation need confirmation.",
    implementation:
      "Proposed design: accessible product discovery, server-validated cart pricing and a protected administration surface.",
    tradeoffs:
      "Fast cached catalog pages must not be treated as an authoritative source of stock at checkout.",
    testing:
      "Proposed checks: stale prices, unavailable variants, invalid quantities and permission boundaries.",
  },
  {
    slug: "home-library",
    name: "Home library",
    category: "Exploration",
    subtitle: "A place for every good book.",
    description:
      "A proposed personal book catalog with search and collection organization.",
    tags: ["Search", "Catalog"],
    kind: "concept",
    problem:
      "A personal collection becomes more useful when books are easy to find and organize.",
    constraints:
      "Concept scope only; the original application and owner-confirmed status are not available.",
    implementation:
      "Proposed design: a structured book catalog, normalized search and accessible empty states.",
    tradeoffs:
      "Local search preserves privacy and simplicity; a shared library would require persistence and identity.",
    testing:
      "Proposed checks: case-insensitive search, missing metadata, duplicate editions and empty collections.",
  },
];

export const skills = [
  {
    number: "01",
    title: "Interfaces with intent",
    description:
      "Responsive systems, thoughtful state and accessible interactions.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "Redux"],
  },
  {
    number: "02",
    title: "Beyond the interface",
    description:
      "APIs, data boundaries and workflows that handle the unhappy path.",
    tags: ["Node.js", "PHP / Laravel", "REST", "MySQL", "Firestore"],
  },
  {
    number: "03",
    title: "Connected by design",
    description: "Architecture, mobile experiences and reliable delivery.",
    tags: ["Firebase", "Supabase", "React Native / Expo*", "GitHub CI/CD"],
  },
  {
    number: "04",
    title: "Built to keep working",
    description: "Custom WordPress engineering, compatibility and maintenance.",
    tags: ["WordPress", "WooCommerce", "Elementor", "Divi", "CSP"],
  },
];
