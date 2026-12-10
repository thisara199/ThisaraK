import { DistroLink } from "@/components/distro-link";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/portfolio";
import { Eyebrow, Tags } from "@/components/ui";
import { DistroDemo } from "@/features/distro/distro-demo";
import { PosDemo } from "@/features/pos/pos-demo";
import { Architecture } from "@/features/architecture/architecture";
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return {
    title: project?.name || "Project not found",
    description: project?.description,
    alternates: { canonical: `/projects/${slug}` },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const sections = [
    ["01", "The problem", project.problem],
    [
      "02",
      "Role & evidence",
      project.kind === "concept"
        ? "This page records a proposed concept from the development brief. Ownership, individual contributions and project maturity remain unconfirmed."
        : "This repository implements the public demonstration and technical narrative. It does not establish the author’s role in an original customer deployment. Original project contributions and evidence require owner verification.",
    ],
    ["03", "The constraints", project.constraints],
    ["04", "Implementation", project.implementation],
    ["05", "Decisions & tradeoffs", project.tradeoffs],
    ["06", "Testing approach", project.testing],
    [
      "07",
      "Outcomes & evidence",
      project.kind === "concept"
        ? "No shipped outcome or business impact is claimed. The concept requires approval and implementation evidence before publication as completed work."
        : "The evidence available here is the source code and working portfolio demonstration. No customer counts, business outcomes, performance gains or live deployment claims are asserted. Validation results are recorded in the repository handoff.",
    ],
  ];
  return (
    <div className="container case-study">
      <div className="page-heading">
        <Link href="/projects" className="back-link">
          <ArrowLeft size={14} /> All projects
        </Link>
        <Eyebrow>
          {project.category} /{" "}
          {project.kind === "concept"
            ? "PROPOSED CONCEPT"
            : project.kind === "web"
              ? "TECHNICAL PLAYBOOK"
              : "PORTFOLIO SANDBOX"}
        </Eyebrow>
        <h1>
          {project.name}
          <span className="blue">.</span>
        </h1>
        <p className="case-subtitle">{project.subtitle}</p>
        <Tags items={project.tags} />
        {project.kind === "distro" && (
          <div className="distro-live-link">
            <DistroLink />
            <p className="evidence-caption">
              Owner-provided hosted demo. The interactive example below is a
              separate portfolio sandbox.
            </p>
          </div>
        )}
      </div>
      <div className="evidence-banner">
        <span className="live-dot" />
        <p>
          {project.kind === "concept"
            ? "Proposed scope. Original project status is awaiting confirmation."
            : project.kind === "web"
              ? "General engineering guidance. No confidential client details or implied endorsement."
              : "Interactive demonstration built for this portfolio. Synthetic data, no customer connection."}
        </p>
      </div>
      {project.kind === "distro" && <DistroDemo />}
      {project.kind === "pos" && <PosDemo />}
      <div className="case-body">
        <aside>
          <p className="micro">INSIDE THE ENGINEERING</p>
          {sections.map(([number, title]) => (
            <a href={`#section-${number}`} key={number}>
              <span>{number}</span>
              {title}
            </a>
          ))}
        </aside>
        <div className="case-prose">
          {sections.map(([number, title, text]) => (
            <section key={number} id={`section-${number}`}>
              <Eyebrow>
                {number} / {title}
              </Eyebrow>
              <h2>{title}</h2>
              <p>{text}</p>
              {number === "04" && project.kind === "web" && (
                <ol>
                  <li>Map resource origins and critical user journeys.</li>
                  <li>
                    Start with report-only policy in an authorized staging
                    environment.
                  </li>
                  <li>
                    Investigate violations and remove unnecessary script
                    sources.
                  </li>
                  <li>Test forms, embeds, checkout and editorial workflows.</li>
                  <li>
                    Enforce gradually, observe regressions and keep rollback
                    ready.
                  </li>
                </ol>
              )}
            </section>
          ))}
        </div>
      </div>
      {project.kind === "distro" && (
        <div className="case-architecture">
          <Eyebrow>ARCHITECTURE / EXPLORE THE BOUNDARIES</Eyebrow>
          <Architecture />
        </div>
      )}
      <div className="case-next">
        <p>Explore the implementation, one interaction at a time.</p>
        <Link href="/lab" className="button primary">
          Open engineering lab <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}
