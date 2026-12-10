"use client";
import { useState } from "react";
import {
  Globe2,
  Smartphone,
  ShieldCheck,
  Workflow,
  Database,
  Activity,
  ArrowRight,
} from "lucide-react";
const nodes = [
  {
    id: "web",
    label: "Web client",
    sub: "NEXT.JS / REACT",
    icon: Globe2,
    title: "The interaction boundary",
    body: "The browser owns presentation and temporary input state. This portfolio renders content on the server and hydrates only interactive components. Client validation improves feedback; it never replaces server validation.",
    tradeoff:
      "Keep the first render lightweight; defer interaction code until needed.",
  },
  {
    id: "mobile",
    label: "Mobile client",
    sub: "PROPOSED EXPO APP",
    icon: Smartphone,
    title: "Offline is a product state",
    body: "A proposed mobile client queues operations with an idempotency key and the last known inventory version. The portfolio simulates this queue in a browser tab; no native mobile application is included.",
    tradeoff:
      "Real device queues need durable storage, retry policy and explicit conflict resolution.",
  },
  {
    id: "auth",
    label: "Identity",
    sub: "PROPOSED AUTH BOUNDARY",
    icon: ShieldCheck,
    title: "Trust starts at the boundary",
    body: "A production service must verify identity, tenant membership and permissions before reading or writing data. The portfolio sandbox is public, has no real accounts and must never be connected to customer data.",
    tradeoff:
      "Authentication alone does not provide authorization or tenant isolation.",
  },
  {
    id: "service",
    label: "Service layer",
    sub: "VALIDATE / TRANSACT",
    icon: Workflow,
    title: "Business rules belong here",
    body: "The Distro sandbox uses a Next.js route to validate requests and compare stock versions before reserving units. Duplicate request identifiers return their original result. Competing writes produce a visible conflict.",
    tradeoff:
      "Hosted reservations run atomically in shared Redis; local development can use a process-local store. Business data needs durable records and authorization.",
  },
  {
    id: "storage",
    label: "Data storage",
    sub: "DURABLE STORE PROPOSED",
    icon: Database,
    title: "One authoritative record",
    body: "A production design would persist inventory and reservations in a transactional database. Firestore was discussed in the brief but has not been verified against the original Distro repository. This demo uses expiring Redis sessions when hosted, with an in-memory fallback for local development.",
    tradeoff:
      "Choose data models around consistency and query needs, not just SDK convenience.",
  },
  {
    id: "observe",
    label: "Observability",
    sub: "PROPOSED TELEMETRY",
    icon: Activity,
    title: "Make failures explainable",
    body: "A production implementation should attach correlation identifiers to requests, monitor rejected operations and redact sensitive fields. This portfolio exposes controlled error messages; it sends no analytics or telemetry.",
    tradeoff:
      "Useful diagnostics must be balanced with privacy and retention requirements.",
  },
];
export function Architecture() {
  const [selected, setSelected] = useState("service");
  const current = nodes.find((n) => n.id === selected)!;
  const node = (id: string) => {
    const item = nodes.find((n) => n.id === id)!;
    const Icon = item.icon;
    return (
      <button
        className={`architecture-node ${selected === id ? "selected" : ""}`}
        aria-pressed={selected === id}
        onClick={() => setSelected(id)}
      >
        <Icon size={21} />
        <strong>{item.label}</strong>
        <small>{item.sub}</small>
      </button>
    );
  };
  return (
    <div className="architecture">
      <div className="architecture-top">
        <span className="micro">REFERENCE ARCHITECTURE</span>
        <span className="tiny-pill">Select a node to explore</span>
      </div>
      <div className="architecture-map">
        <div>
          {node("web")}
          {node("mobile")}
        </div>
        <ArrowRight className="map-arrow" size={20} />
        <div>
          {node("auth")}
          {node("service")}
        </div>
        <ArrowRight className="map-arrow" size={20} />
        <div>
          {node("storage")}
          {node("observe")}
        </div>
      </div>
      <div className="architecture-explanation" aria-live="polite">
        <span className="blue micro">{current.label.toUpperCase()}</span>
        <h3>{current.title}</h3>
        <p>{current.body}</p>
        <div>
          <span>THE TRADEOFF</span>
          <p>{current.tradeoff}</p>
        </div>
      </div>
    </div>
  );
}
