import {
  Braces,
  Database,
  Globe2,
  Smartphone,
  ShieldCheck,
  Workflow,
} from "lucide-react";
export function SystemVisual() {
  return (
    <div
      className="system-visual"
      role="img"
      aria-label="An original connected system illustration: web and mobile clients, a service layer and data storage."
    >
      <div className="orbital-grid" />
      <div className="system-orbit orbit-one" />
      <div className="system-orbit orbit-two" />
      <div className="system-orbit orbit-three" />
      <svg
        className="system-wires"
        viewBox="0 0 600 540"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="wire"
            x1="100"
            y1="100"
            x2="500"
            y2="450"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#284575" />
            <stop offset=".5" stopColor="#78a8ff" />
            <stop offset="1" stopColor="#234687" />
          </linearGradient>
        </defs>
        <path
          d="M125 150H210L300 250L410 130H490M100 365H205L300 250L420 390H500M300 250V75M300 250V460"
          stroke="url(#wire)"
          strokeWidth="1.4"
        />
        <path
          className="signal-path"
          d="M125 150H210L300 250L420 390H500"
          stroke="#9ac0ff"
          strokeWidth="3"
          strokeDasharray="8 320"
        />
      </svg>
      <div className="system-core">
        <div className="core-top">
          <Braces size={37} strokeWidth={1.4} />
        </div>
        <span>SYSTEM CORE</span>
        <small>Built to connect.</small>
      </div>
      <div className="system-node node-web">
        <Globe2 size={19} />
        <div>
          Web client<small>INTERFACE LAYER</small>
        </div>
        <i />
      </div>
      <div className="system-node node-mobile">
        <Smartphone size={19} />
        <div>
          Mobile app<small>OFFLINE CAPABLE</small>
        </div>
        <i />
      </div>
      <div className="system-node node-data">
        <Database size={19} />
        <div>
          Data & services<small>CONNECTED BY DESIGN</small>
        </div>
        <i />
      </div>
      <div className="node-dot dot-auth">
        <ShieldCheck size={20} />
      </div>
      <div className="node-dot dot-flow">
        <Workflow size={21} />
      </div>
      <div className="visual-coordinate coordinate-top">
        FIG. 01 — THE CONNECTED SYSTEM
      </div>
      <div className="visual-coordinate coordinate-bottom">
        <span className="live-dot" /> IDEAS → INTERFACES → INFRASTRUCTURE
      </div>
    </div>
  );
}
