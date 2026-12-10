"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Boxes,
  ShoppingBag,
  ShieldCheck,
  CalendarDays,
  Warehouse,
  Store,
  Library,
  Search,
} from "lucide-react";
import { projects } from "@/content/portfolio";
import { Tags } from "@/components/ui";
const icons = [
  Boxes,
  ShoppingBag,
  ShieldCheck,
  CalendarDays,
  Warehouse,
  Store,
  Library,
];
export function ProjectGallery() {
  const [category, setCategory] = useState("All work");
  const [query, setQuery] = useState("");
  const filtered = projects.filter(
    (project) =>
      (category === "All work" || project.category === category) &&
      `${project.name} ${project.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="gallery-toolbar">
        <div className="filter-tabs">
          {[
            "All work",
            "Product engineering",
            "Web engineering",
            "Exploration",
          ].map((item) => (
            <button
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search-box">
          <Search size={15} />
          <input
            aria-label="Search projects"
            placeholder="Find a project"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <p className="gallery-count" role="status">
        {filtered.length} projects · apps, demonstrations and proposed concepts
      </p>
      <div className="project-grid">
        {filtered.map((project) => {
          const Icon = icons[projects.indexOf(project)];
          return (
            <Link
              href={`/projects/${project.slug}`}
              className={`project-card project-${project.kind}`}
              key={project.slug}
            >
              <div className="project-art">
                <div className="project-art-grid" />
                <Icon size={62} strokeWidth={1} />
                <span className="project-number">
                  0{projects.indexOf(project) + 1}
                </span>
                <span className="project-type">
                  {project.kind === "android"
                    ? "EARLY-ACCESS ANDROID APP"
                    : project.kind === "concept"
                      ? "PROPOSED CONCEPT"
                      : project.kind === "web"
                        ? "TECHNICAL PLAYBOOK"
                        : "WORKING SANDBOX"}
                </span>
              </div>
              <div className="project-card-body">
                <div>
                  <h2>{project.name}</h2>
                  <ArrowUpRight size={20} />
                </div>
                <p>{project.description}</p>
                <Tags items={project.tags} />
              </div>
            </Link>
          );
        })}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          <h2>No projects found.</h2>
          <p>Try a different keyword or explore all work.</p>
          <button
            className="button subtle"
            onClick={() => {
              setQuery("");
              setCategory("All work");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </>
  );
}
