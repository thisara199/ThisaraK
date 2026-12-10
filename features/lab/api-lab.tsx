"use client";
import { useState } from "react";
import { Play, Braces } from "lucide-react";
export function ApiLab() {
  const [scenario, setScenario] = useState("valid");
  const [output, setOutput] = useState(
    "Run a request to inspect the real server response.",
  );
  const [code, setCode] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const quantity = scenario === "invalid" ? -2 : scenario === "stock" ? 24 : 4;
  async function run() {
    setBusy(true);
    setCode(null);
    try {
      const send = (body: object) =>
        fetch("/api/demo/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      const initial = await send({ action: "reset" });
      const session = await initial.json();
      if (!initial.ok) {
        setCode(initial.status);
        setOutput(JSON.stringify(session, null, 2));
        return;
      }
      if (scenario === "stock") {
        const competing = await send({
          action: "reserve",
          ...session,
          quantity: 2,
          requestId: crypto.randomUUID(),
        });
        const result = await competing.json();
        if (!competing.ok) {
          setCode(competing.status);
          setOutput(JSON.stringify(result, null, 2));
          return;
        }
        session.version = result.version;
      }
      const response = await send({
        action: "reserve",
        ...session,
        quantity,
        version:
          scenario === "conflict" ? session.version + 1 : session.version,
        requestId: crypto.randomUUID(),
      });
      setCode(response.status);
      setOutput(JSON.stringify(await response.json(), null, 2));
    } catch {
      setOutput("Network unavailable. Reconnect and try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="api-lab">
      <div className="api-heading">
        <Braces size={20} />
        <span>Request playground</span>
        <span className="demo-label">LIVE LOCAL API</span>
      </div>
      <div className="api-body">
        <div>
          <label htmlFor="api-scenario">Choose a scenario</label>
          <select
            id="api-scenario"
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
          >
            <option value="valid">Valid reservation · 200</option>
            <option value="invalid">Invalid quantity · 400</option>
            <option value="conflict">Version conflict · 409</option>
            <option value="stock">Insufficient stock · 422</option>
          </select>
          <p className="api-endpoint">
            <span>POST</span> /api/demo/orders
          </p>
          <pre>
            {JSON.stringify(
              {
                action: "reserve",
                quantity,
                version:
                  scenario === "conflict" ? 2 : scenario === "stock" ? 2 : 1,
                sessionId: "<isolated session>",
                requestId: "<unique request>",
              },
              null,
              2,
            )}
          </pre>
          <button
            onClick={run}
            disabled={busy}
            className="button primary small"
          >
            <Play size={13} />
            {busy ? "Running request…" : "Send request"}
          </button>
        </div>
        <div className="api-response">
          <div className="panel-label">
            <span>SERVER RESPONSE</span>
            <span className={code && code >= 400 ? "amber" : "green"}>
              {code ?? "—"}
            </span>
          </div>
          <pre aria-live="polite">{output}</pre>
          <p>
            No credentials. Synthetic stock only. Each run creates an isolated
            session.
          </p>
        </div>
      </div>
    </div>
  );
}
