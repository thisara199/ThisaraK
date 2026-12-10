"use client";
import { useState } from "react";
import {
  Boxes,
  LayoutDashboard,
  ShoppingBag,
  Truck,
  BarChart3,
  Wifi,
  WifiOff,
  ArrowRight,
  Check,
  RotateCcw,
  Smartphone,
  AlertTriangle,
} from "lucide-react";
type Session = { sessionId: string; stock: number; version: number };
export function DistroDemo() {
  const [session, setSession] = useState<Session | null>(null);
  const [offline, setOffline] = useState(false);
  const [quantity, setQuantity] = useState(4);
  const [queued, setQueued] = useState(false);
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState(0);
  const [message, setMessage] = useState(
    "A sample order. A real server stock check. Start the sandbox to explore.",
  );
  const [conflict, setConflict] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [requestId, setRequestId] = useState("");
  async function api(body: object) {
    const response = await fetch("/api/demo/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data;
  }
  async function reset() {
    setBusy(true);
    try {
      const data = await api({ action: "reset" });
      setSession(data);
      setQueued(false);
      setStage(0);
      setOffline(false);
      setConflict(false);
      setOrderId("");
      setRequestId(crypto.randomUUID());
      setMessage(
        "Session ready. Try going offline, queueing an order, then reconnecting.",
      );
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function reserve() {
    if (!session) return;
    if (offline) {
      setQueued(true);
      setMessage(
        `${quantity} units queued on this device. Reconnect to synchronize.`,
      );
      return;
    }
    setBusy(true);
    try {
      const result = await api({
        action: "reserve",
        ...session,
        quantity,
        requestId,
      });
      setSession({ ...session, stock: result.stock, version: result.version });
      setStage(1);
      setQueued(false);
      setConflict(false);
      setOrderId(result.orderId);
      setMessage(
        `Order ${result.orderId} reserved. Stock updated atomically on the server.`,
      );
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function competingOrder() {
    if (!session) return;
    setBusy(true);
    try {
      const result = await api({
        action: "reserve",
        ...session,
        quantity: 2,
        requestId: crypto.randomUUID(),
      });
      setConflict(true);
      setSession({ ...session, stock: result.stock });
      setMessage(
        "Another synthetic device reserved 2 units. This device still has the old version. Sync to see the conflict.",
      );
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function refreshStock() {
    if (!session) return;
    setBusy(true);
    try {
      const latest = await api({
        action: "read",
        sessionId: session.sessionId,
      });
      setSession(latest);
      setConflict(false);
      setMessage(
        "Latest server stock reviewed. Retry the order to reserve against current stock.",
      );
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="distro-device">
      <div className="demo-window-bar">
        <span>
          <i />
          <i />
          <i />
        </span>
        <span>distro / operations workspace</span>
        <span className="demo-label">SYNTHETIC DATA</span>
      </div>
      <div className="distro-app">
        <aside
          className="distro-sidebar"
          aria-label="Illustrative workspace sidebar"
        >
          <div className="distro-logo">
            <Boxes size={24} />
            <strong>
              distro<span>.</span>
            </strong>
          </div>
          <div className="sidebar-item selected">
            <LayoutDashboard size={16} />
            <span>Overview</span>
          </div>
          <div className="sidebar-item">
            <ShoppingBag size={16} />
            <span>Orders</span>
          </div>
          <div className="sidebar-item">
            <Boxes size={16} />
            <span>Inventory</span>
          </div>
          <div className="sidebar-item">
            <Truck size={16} />
            <span>Dispatch</span>
          </div>
          <div className="sidebar-item">
            <BarChart3 size={16} />
            <span>Reports</span>
          </div>
          <div className="sidebar-bottom">
            <span className="avatar">S</span>
            <span>
              Sandbox workspace<small>Isolated demo session</small>
            </span>
          </div>
        </aside>
        <div className="distro-content">
          <div className="demo-title-row">
            <div>
              <p className="micro">WORKSPACE / OVERVIEW</p>
              <h3>Distribution, connected.</h3>
            </div>
            <span className="tiny-pill">
              <span className="live-dot" /> Demo
            </span>
          </div>
          <div className="demo-stats">
            <div>
              <span>Available stock</span>
              <strong>
                {session?.stock ?? 24}
                <small> units</small>
              </strong>
              <em>Sample product · ST-001</em>
            </div>
            <div>
              <span>Order status</span>
              <strong className="stat-word">
                {["Ready", "Reserved", "Invoiced", "Dispatched"][stage]}
              </strong>
              <em>{orderId || "Your next sample order"}</em>
            </div>
            <div>
              <span>Sync state</span>
              <strong className="stat-word">
                {offline ? "Offline" : queued ? "Queued" : "Connected"}
              </strong>
              <em>{queued ? "1 pending operation" : "Web ↔ service layer"}</em>
            </div>
          </div>
          <div className="workflow-panel">
            <div className="panel-label">
              <span>ORDER-TO-DELIVERY WORKFLOW</span>
              <span>0{stage + 1} / 04</span>
            </div>
            <div className="workflow-steps">
              {["Capture", "Reserve", "Invoice", "Dispatch"].map(
                (step, index) => (
                  <div
                    key={step}
                    className={index <= stage ? "step active" : "step"}
                  >
                    <span>
                      {index < stage ? <Check size={13} /> : `0${index + 1}`}
                    </span>
                    <small>{step}</small>
                    {index < 3 && <i />}
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="order-panel">
            <div>
              <span className="product-cube">
                <Boxes size={23} />
              </span>
              <div>
                <strong>Studio supply box</strong>
                <small>ST-001 · Synthetic inventory</small>
              </div>
            </div>
            <label className="quantity-label">
              Qty
              <input
                type="number"
                min="1"
                max="24"
                value={quantity}
                disabled={busy || queued || stage > 0}
                onChange={(e) => setQuantity(Number(e.target.value))}
                aria-label="Order quantity"
              />
            </label>
          </div>
          <div className="demo-controls">
            {!session ? (
              <button
                className="button primary small"
                onClick={reset}
                disabled={busy}
              >
                Start sandbox <ArrowRight size={14} />
              </button>
            ) : (
              <>
                {stage === 0 && (
                  <>
                    <button
                      className="button primary small"
                      onClick={reserve}
                      disabled={busy || (offline && queued)}
                    >
                      {queued
                        ? "Sync queued order"
                        : offline
                          ? "Queue order"
                          : "Reserve stock"}
                      <ArrowRight size={14} />
                    </button>
                    <button
                      className="button subtle small"
                      onClick={() => {
                        setOffline(!offline);
                        setMessage(
                          offline
                            ? "Reconnected. Sync the queued order when ready."
                            : "Offline mode simulated. Orders stay in this tab until synchronized.",
                        );
                      }}
                      disabled={busy}
                    >
                      {offline ? <WifiOff size={14} /> : <Wifi size={14} />}
                      {offline ? "Reconnect" : "Go offline"}
                    </button>
                  </>
                )}
                {stage === 1 && (
                  <button
                    className="button primary small"
                    onClick={() => {
                      setStage(2);
                      setMessage(
                        "Sample invoice prepared. No financial document was issued.",
                      );
                    }}
                  >
                    Prepare invoice <ArrowRight size={14} />
                  </button>
                )}
                {stage === 2 && (
                  <button
                    className="button primary small"
                    onClick={() => {
                      setStage(3);
                      setMessage(
                        "Workflow complete. Dispatch is simulated; no shipment was created.",
                      );
                    }}
                  >
                    Simulate dispatch <Truck size={14} />
                  </button>
                )}
                <button
                  className="icon-button"
                  onClick={reset}
                  disabled={busy}
                  aria-label="Reset Distro sandbox"
                >
                  <RotateCcw size={15} />
                </button>
              </>
            )}
          </div>
          <p className="demo-feedback" role="status">
            {busy ? "Checking the demo service…" : message}
          </p>
          {session && stage === 0 && (
            <div className="conflict-controls">
              {!conflict ? (
                <button
                  onClick={competingOrder}
                  disabled={busy || session.stock < 2}
                >
                  <AlertTriangle size={12} /> Simulate competing order
                </button>
              ) : (
                <button onClick={refreshStock} disabled={busy}>
                  Review latest stock & retry
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="device-caption">
        <Smartphone size={13} />
        <span>
          Offline queue simulated in this tab · reservations validated by the
          demo server
        </span>
      </div>
    </div>
  );
}
