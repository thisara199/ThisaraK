import { Eyebrow, ArrowLink } from "@/components/ui";
import {
  Mail,
  FileText,
  Download,
  ArrowUpRight,
  Phone,
  MessageCircle,
} from "lucide-react";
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
          Get in touch by email, phone, or WhatsApp.
        </p>
      </div>
      <div className="contact-grid">
        <section className="contact-card">
          <Mail size={26} />
          <span className="micro">01 / GET IN TOUCH</span>
          <h2>A direct connection.</h2>
          <p>Have a project or an opportunity in mind? Let’s talk.</p>
          <div className="contact-methods">
            <a href="mailto:thisara199@gmail.com">
              <Mail size={18} aria-hidden="true" />
              <span>
                <small>EMAIL</small>thisara199@gmail.com
              </span>
            </a>
            <a href="tel:+94712232151">
              <Phone size={18} aria-hidden="true" />
              <span>
                <small>PHONE</small>+94 71 223 2151
              </span>
            </a>
            <a
              className="button primary"
              href="https://wa.me/94712232151"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat on WhatsApp
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
        <section className="contact-card" id="cv">
          <FileText size={26} />
          <span className="micro">02 / THE CAREER OVERVIEW</span>
          <h2>The details, on paper.</h2>
          <p>
            Download my CV for an overview of my software engineering experience,
            skills, and education.
          </p>
          <a
            href="/downloads/Thisara_Senior_Software_Engineer_CV.pdf"
            download
            className="button primary"
          >
            Download CV (PDF)
            <Download size={16} aria-hidden="true" />
          </a>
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
