import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
export function Footer() {
  return (
    <footer>
      <div className="container footer-main">
        <div>
          <p className="eyebrow">THE NEXT CHAPTER</p>
          <h2>
            Good software starts
            <br />
            with a conversation<span className="blue">.</span>
          </h2>
        </div>
        <Link
          className="round-link"
          href="/contact"
          aria-label="Contact Thisara"
        >
          <ArrowUpRight size={32} />
        </Link>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Thisara K Rupasinghe</p>
        <p>Thoughtfully designed. Carefully engineered.</p>
        <a href="#top">
          Back to top <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
}
