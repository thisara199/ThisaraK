import { SystemVisual } from "@/components/system-visual";
import { Eyebrow, ArrowLink, Tags } from "@/components/ui";
import { person, career } from "@/content/portfolio";
export const metadata = { title: "About", alternates: { canonical: "/about" } };
export default function About() {
  return (
    <div className="container">
      <div className="page-heading">
        <Eyebrow>ABOUT / THE PERSON BEHIND THE WORK</Eyebrow>
        <h1>
          Thoughtful by design.
          <br />
          <span className="muted-heading">Engineer by practice.</span>
        </h1>
        <p>
          {person.name} · {person.title}
        </p>
      </div>
      <div className="about-layout">
        <div className="about-system">
          <SystemVisual />
        </div>
        <div className="about-copy">
          <h2>{person.tagline}</h2>
          <p>
            My work spans web interfaces, custom WordPress engineering and
            full-stack applications. I care about what happens beyond the happy
            path: how an integration fails, how a workflow recovers and how an
            interface helps someone finish their task.
          </p>
          <p>
            This portfolio makes that thinking tangible through working
            demonstrations and technical explanations. Its product sandboxes use
            synthetic data, with clear boundaries between implemented behavior
            and proposed architecture.
          </p>
          <Tags items={["Web", "Mobile workflows", "Cloud architecture"]} />
          <ArrowLink href="/lab">Explore how I approach engineering</ArrowLink>
        </div>
      </div>
      <section className="section">
        <Eyebrow>EXPERIENCE / CAREER TIMELINE</Eyebrow>
        <div className="career-list">
          {career.map((item) => (
            <article className="career-row" key={item.company}>
              <div className="career-date">{item.date}</div>
              <div>
                <h3>{item.company}</h3>
                <p className="career-role">{item.role}</p>
              </div>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="lab-section" aria-labelledby="education-heading">
        <Eyebrow>EDUCATION / ACADEMIC FOUNDATION</Eyebrow>
        <h2 id="education-heading" className="education-heading">
          Education.
        </h2>
        <div className="contact-grid">
          <article className="contact-card">
            <span className="micro">BACHELOR’S DEGREE</span>
            <h3>BSc (Hons) Computer Science</h3>
            <p>University of Gloucestershire</p>
          </article>
          <article className="contact-card">
            <span className="micro">DIPLOMA</span>
            <h3>Diploma in Computing</h3>
            <p>NSBM Green University</p>
          </article>
        </div>
      </section>
    </div>
  );
}
