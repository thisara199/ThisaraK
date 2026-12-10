import { DistroLink } from "@/components/distro-link";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Download,
  Check,
  Code2,
  ShieldCheck,
  Layers3,
  CircleDot,
} from "lucide-react";
import {
  Eyebrow,
  SectionTitle,
  ArrowLink,
  Tags,
  Status,
} from "@/components/ui";
import { SystemVisual } from "@/components/system-visual";
import { ScrollMotion } from "@/components/motion";
import { DistroDemo } from "@/features/distro/distro-demo";
import { PosDemo } from "@/features/pos/pos-demo";
import { Architecture } from "@/features/architecture/architecture";
import { career, skills } from "@/content/portfolio";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <ScrollMotion />
      <section className="hero container" id="home">
        <div className="hero-content">
          <Eyebrow>THISARA K RUPASINGHE</Eyebrow>
          <h1>
            Senior Software
            <br />
            <span className="hero-engineer">
              Engineer<span className="blue">.</span>
            </span>
          </h1>
          <h2>
            Engineering intelligent
            <br />
            digital ecosystems.
          </h2>
          <p>
            Designing and developing scalable software
            <br className="desktop-break" /> solutions across web, mobile and
            cloud.
          </p>
          <div className="hero-actions">
            <Link href="#products" className="button primary">
              Explore my work <ArrowUpRight size={17} />
            </Link>
            <a
              href="/downloads/Thisara_Senior_Software_Engineer_CV.pdf"
              download
              className="button subtle"
            >
              Download CV <Download size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-note">
            <span className="live-dot" />
            <span>Thoughtful interfaces. Resilient systems.</span>
          </div>
        </div>
        <SystemVisual />
        <div className="hero-bottom">
          <a href="#products">
            <span className="scroll-icon">
              <ArrowDown size={15} />
            </span>
            SCROLL TO EXPLORE
          </a>
          <span>FROM THE INTERFACE TO THE INFRASTRUCTURE</span>
          <span>01 — 06</span>
        </div>
      </section>
      <div className="discipline-strip">
        <div className="container">
          <span>
            <Code2 size={17} /> Full-stack engineering
          </span>
          <i>+</i>
          <span>
            <Layers3 size={17} /> Product thinking
          </span>
          <i>+</i>
          <span>
            <ShieldCheck size={17} /> Built for reliability
          </span>
          <i>+</i>
          <span>
            <CircleDot size={17} /> Details that matter
          </span>
        </div>
      </div>
      <section className="container section" id="products">
        <SectionTitle
          number="01"
          label="SELECTED PRODUCTS"
          title={
            <>
              Less telling.
              <br />
              <span className="muted-heading">More building.</span>
            </>
          }
        >
          <p>
            Explore the decisions behind the interfaces.
            <br />
            Then put the working demos to the test.
          </p>
          <ArrowLink href="/projects">View all projects</ArrowLink>
        </SectionTitle>
        <div className="distro-story" data-reveal>
          <div className="distro-copy">
            <Status />
            <p className="project-kicker">FEATURED PRODUCT / 01</p>
            <h3 className="product-heading">
              Distro<span className="blue">.</span>
            </h3>
            <p className="product-tagline">
              Every order.
              <br />
              One connected system.
            </p>
            <p className="body-copy">
              From the field to the warehouse. An integrated distribution
              workflow built around the realities of inventory, delivery and
              unreliable connections.
            </p>
            <ul className="check-list">
              <li>
                <Check size={15} /> Connected web & mobile workflows
              </li>
              <li>
                <Check size={15} /> Offline queue & conflict recovery
              </li>
              <li>
                <Check size={15} /> Server-validated stock reservations
              </li>
            </ul>
            <Tags items={["Next.js", "TypeScript", "API sandbox"]} />
            <ArrowLink href="/projects/distro">
              Inside the engineering
            </ArrowLink>
            <div className="distro-live-link">
              <DistroLink />
            </div>
          </div>
          <DistroDemo />
        </div>
        <p className="evidence-caption">
          Built for this portfolio · synthetic data · original product
          architecture and deployment status await verification.
        </p>
      </section>
      <section className="pos-section" id="retail">
        <div className="container section">
          <div className="pos-story" data-reveal>
            <div className="pos-story-copy">
              <Eyebrow>02 / THE RETAIL EXPERIENCE</Eyebrow>
              <h2>
                Small interactions.
                <br />
                <span className="muted-heading">A complete system.</span>
              </h2>
              <p>
                A faster path from “I’ll take it” to checked out. Try the retail
                sandbox: build a cart, test stock limits, and make a sample
                sale.
              </p>
              <ArrowLink href="/projects/retail-pos">
                Explore the POS case study
              </ArrowLink>
            </div>
            <div className="pos-feature-note">
              <span className="tiny-pill">TRY IT RIGHT HERE</span>
              <p>
                Real state. Real validation.
                <br />
                Entirely sample transactions.
              </p>
            </div>
          </div>
          <div data-reveal>
            <PosDemo />
          </div>
        </div>
      </section>
      <section className="container section" id="projects">
        <SectionTitle
          number="03"
          label="WEB ENGINEERING"
          title={
            <>
              The work behind
              <br />
              <span className="muted-heading">the working website.</span>
            </>
          }
        >
          <p>
            Enterprise web engineering is as much about keeping things
            dependable as building something new.
          </p>
        </SectionTitle>
        <div className="enterprise-grid" data-reveal>
          <div className="enterprise-visual">
            <span className="micro">ENGINEERING / CONTINUOUS CARE</span>
            <div className="code-window">
              <div>
                <i />
                <i />
                <i />
                <span>security-policy.config</span>
              </div>
              <pre>
                <span className="code-comment">
                  {"// Make change deliberate."}
                </span>
                {"\n"}
                <span className="code-purple">const</span> rollout = {"{\n"}{" "}
                mode:{" "}
                <span className="code-green">&apos;report-only&apos;</span>,
                {"\n"} validate: [
                <span className="code-green">&apos;forms&apos;</span>,{" "}
                <span className="code-green">&apos;integrations&apos;</span>],
                {"\n"} observe: <span className="code-blue">true</span>,{"\n"}{" "}
                rollback: <span className="code-green">&apos;ready&apos;</span>
                {"\n}"};
              </pre>
              <div className="code-check">
                <ShieldCheck size={14} /> Observe. Validate. Enforce.
              </div>
            </div>
            <span className="visual-footnote">
              ILLUSTRATIVE CONFIGURATION / NOT CLIENT CODE
            </span>
          </div>
          <div className="enterprise-copy">
            <h3>Reliability is a feature.</h3>
            <p>
              Custom WordPress development, integrations, performance and
              ongoing maintenance—with attention to the workflows a change might
              affect.
            </p>
            <div className="enterprise-points">
              <div>
                <span>01</span>
                <p>Custom themes & plugins</p>
              </div>
              <div>
                <span>02</span>
                <p>Security & compatibility</p>
              </div>
              <div>
                <span>03</span>
                <p>Performance & maintenance</p>
              </div>
            </div>
            <ArrowLink href="/projects/enterprise-web">
              Read the CSP rollout playbook
            </ArrowLink>
            <small>
              Client-specific work will be added after disclosure approval.
            </small>
          </div>
        </div>
      </section>
      <section className="career-section" id="experience">
        <div className="container section">
          <SectionTitle
            number="04"
            label="THE JOURNEY"
            title={
              <>
                Built on experience.
                <br />
                <span className="muted-heading">Driven by curiosity.</span>
              </>
            }
          >
            <p>
              From custom websites to connected applications. A continuing focus
              on useful, dependable software.
            </p>
            <ArrowLink href="/about">A little more about me</ArrowLink>
          </SectionTitle>
          <div className="career-list">
            {career.map((item, i) => (
              <article className="career-row" key={item.company} data-reveal>
                <div className="career-date">
                  <span
                    className={i === 0 ? "career-dot current" : "career-dot"}
                  />
                  {item.date}
                </div>
                <div>
                  <h3>
                    {item.company}
                    {i === 0 && <span className="current-label">CURRENT</span>}
                  </h3>
                  <p className="career-role">{item.role}</p>
                </div>
                <div>
                  <p>{item.description}</p>
                  <small>{item.detail}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container section" id="skills">
        <SectionTitle
          number="05"
          label="TOOLS & THINKING"
          title={
            <>
              Across the stack.
              <br />
              <span className="muted-heading">Beyond the buzzwords.</span>
            </>
          }
        >
          <p>
            A toolkit is a starting point. The interesting part is how the
            pieces work together.
          </p>
          <ArrowLink href="/lab">Enter the engineering lab</ArrowLink>
        </SectionTitle>
        <div className="skill-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.number}>
              <span className="micro">/{skill.number}</span>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <Tags items={skill.tags} />
            </article>
          ))}
        </div>
        <p className="evidence-caption">
          Technology areas from the supplied brief. *Native mobile
          implementation requires repository verification.
        </p>
        <div className="architecture-home">
          <div>
            <Eyebrow>THE BIGGER PICTURE</Eyebrow>
            <h3>Connected, with intention.</h3>
            <p className="body-copy">
              Explore the boundaries in a reference system. Each layer has a
              responsibility—and a tradeoff.
            </p>
          </div>
          <Architecture />
        </div>
      </section>
      <section className="container lab-invitation" id="lab">
        <div>
          <Eyebrow>06 / THE ENGINEERING LAB</Eyebrow>
          <h2>
            Go ahead.
            <br />
            Try the unhappy path.
          </h2>
          <p>
            Invalid input. Stale stock. An empty search.
            <br />
            Good engineering has an answer for all of them.
          </p>
        </div>
        <Link href="/lab" className="lab-link">
          <span className="lab-symbol">{"{ }"}</span>
          <span>
            Open the lab <ArrowRight size={20} />
          </span>
        </Link>
      </section>
    </>
  );
}
