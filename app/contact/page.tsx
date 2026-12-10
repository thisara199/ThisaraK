import { Eyebrow, ArrowLink } from "@/components/ui";
import { Mail, FileText, ArrowUpRight } from "lucide-react";
export const metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <div className="container contact-page">
      <div className="page-heading">
        <Eyebrow>CONTACT / START A CONVERSATION</Eyebrow>
        <h1>
          Let’s build
          <br />
          something useful<span className="blue">.</span>
        </h1>
        <p>
          Good engineering begins with understanding the problem.
          <br />
          Explore the work while verified contact details are being prepared.
        </p>
      </div>
      <div className="contact-grid">
        <section className="contact-card">
          <Mail size={26} />
          <span className="micro">01 / GET IN TOUCH</span>
          <h2>A direct connection.</h2>
          <p>
            Verified email and professional profile links will be added before
            public release.
          </p>
          <span className="pending-label">Contact details pending</span>
        </section>
        <section className="contact-card" id="cv">
          <FileText size={26} />
          <span className="micro">02 / THE CAREER OVERVIEW</span>
          <h2>The details, on paper.</h2>
          <p>
            The approved CV has not been supplied yet. In the meantime, the
            career overview is available on the About page.
          </p>
          <ArrowLink href="/about">View career overview</ArrowLink>
          <span className="pending-label">CV download pending</span>
        </section>
      </div>
      <div className="contact-note">
        <span>No contact data is collected by this site.</span>
        <ArrowUpRight size={16} />
        <p>
          Interested in how the portfolio works? The engineering lab is open to
          explore.
        </p>
        <ArrowLink href="/lab">Visit the lab</ArrowLink>
      </div>
    </div>
  );
}
