import { Eyebrow, SectionTitle, ArrowLink } from "@/components/ui";
import { ApiLab } from "@/features/lab/api-lab";
import { DataTable } from "@/features/lab/data-table";
import { Architecture } from "@/features/architecture/architecture";
export const metadata = {
  title: "Engineering lab",
  description:
    "Run validated API requests, explore system boundaries and interact with synthetic inventory.",
  alternates: { canonical: "/lab" },
};
export default function Lab() {
  return (
    <div className="container lab-page">
      <div className="page-heading">
        <Eyebrow>THE ENGINEERING LAB / OPEN THE HOOD</Eyebrow>
        <h1>
          Proof in the interaction<span className="blue">.</span>
        </h1>
        <p>
          Small experiments. Real behavior.
          <br />
          Explore validation, state, data and the boundaries between them.
        </p>
      </div>
      <section className="lab-section">
        <SectionTitle
          number="01"
          label="BACKEND & VALIDATION"
          title="Every request has a contract."
        >
          <p>
            These requests reach the portfolio’s actual server route. Try
            invalid input and inspect the response.
          </p>
        </SectionTitle>
        <ApiLab />
      </section>
      <section className="lab-section">
        <SectionTitle
          number="02"
          label="FRONTEND & DATA"
          title="Find. Sort. Understand."
        >
          <p>
            Search by product, SKU or location. Sorting and empty states work
            with keyboard and touch.
          </p>
        </SectionTitle>
        <DataTable />
      </section>
      <section className="lab-section">
        <SectionTitle
          number="03"
          label="SYSTEM DESIGN"
          title="Boundaries make better systems."
        >
          <p>
            A reference design with implementation status stated at every layer.
          </p>
        </SectionTitle>
        <Architecture />
      </section>
      <section className="lab-section engineering-process">
        <Eyebrow>04 / AI-ASSISTED ENGINEERING</Eyebrow>
        <h2>Assistance, with accountability.</h2>
        <p>
          This portfolio was developed with an AI coding agent from the owner’s
          brief. Generated code is a starting point for verification: explicit
          constraints, tests, review and documented limitations remain part of
          the engineering work.
        </p>
        <div className="process-grid">
          <div>
            <span>01 / SPECIFY</span>
            <h3>Make the boundaries explicit.</h3>
            <p>
              Synthetic data, no invented outcomes, isolated demo services and
              content approval gates.
            </p>
          </div>
          <div>
            <span>02 / IMPLEMENT</span>
            <h3>Keep the rules testable.</h3>
            <p>
              Pure cart operations, typed content and a small server transaction
              boundary.
            </p>
          </div>
          <div>
            <span>03 / VERIFY</span>
            <h3>Inspect the unhappy path.</h3>
            <p>
              Automated unit and browser checks, accessibility audits and a
              production build. Results are recorded in the repository’s
              validation report.
            </p>
          </div>
        </div>
        <div className="changelog">
          <span className="micro">
            REPOSITORY CHANGE LOG / INITIAL IMPLEMENTATION
          </span>
          <p>
            <span className="green">+</span> Responsive portfolio, case studies
            and content approval register
          </p>
          <p>
            <span className="green">+</span> Offline order simulation, conflict
            detection and receipt flow
          </p>
          <p>
            <span className="green">+</span> Validation tests, browser journeys
            and deployment documentation
          </p>
        </div>
        <ArrowLink href="/projects/distro">
          Explore the complete Distro workflow
        </ArrowLink>
      </section>
    </div>
  );
}
