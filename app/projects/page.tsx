import { Eyebrow } from "@/components/ui";
import { ProjectGallery } from "@/components/project-gallery";
export const metadata = {
  title: "Projects",
  description:
    "Interactive product sandboxes, technical playbooks and proposed concepts.",
  alternates: { canonical: "/projects" },
};
export default function Projects() {
  return (
    <div className="container">
      <div className="page-heading">
        <Eyebrow>THE WORK / SELECTED EXPLORATIONS</Eyebrow>
        <h1>
          Ideas, engineered<span className="blue">.</span>
        </h1>
        <p>
          Working software, considered decisions and the details between.
          <br />
          Explore a sandbox or step inside the engineering.
        </p>
      </div>
      <div className="gallery-section">
        <ProjectGallery />
      </div>
    </div>
  );
}
