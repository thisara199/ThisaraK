import { ArrowUpRight } from "lucide-react";
export function DistroLink() {
  return (
    <a
      className="button primary"
      href="https://distro-509019.web.app/app"
      target="_blank"
      rel="noopener noreferrer"
    >
      Open Distro demo <ArrowUpRight size={16} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
