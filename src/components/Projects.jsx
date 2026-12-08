import { useState } from "react";
import { projects } from "../data/projects";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const ALL = "All";

// Build the filter list from the tags actually used, so it never goes out of sync
const filters = [
  ALL,
  ...Array.from(new Set(projects.flatMap((project) => project.tags))).sort(),
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState(ALL);

  const visibleProjects =
    activeFilter === ALL
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter));

  return (
    <section id="projects" className="py-24">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Projects" title="Things I've built" />

        {/* Filter buttons */}
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="mb-10 flex flex-wrap justify-center gap-2 lg:justify-start"
        >
          {filters.map((filter) => {
            const isActive = filter === activeFilter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-300 text-slate-600 hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default Projects;
