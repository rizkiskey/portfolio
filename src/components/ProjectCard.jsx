import { ExternalLinkIcon, GithubIcon } from "./icons";

// Shared styles for the small action links at the bottom of the card
const linkClass =
  "inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-indigo-500 dark:text-slate-300 dark:hover:text-indigo-400";

function ProjectCard({ project }) {
  const { title, description, tags, demoUrl, repoUrl, gradient } = project;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      {/* Gradient thumbnail, swap for an <img> when you have screenshots */}
      <div
        aria-hidden="true"
        className={`flex h-40 items-center justify-center bg-linear-to-br ${gradient} text-5xl font-extrabold text-white/90`}
      >
        {title[0]}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-5 border-t border-slate-200 pt-4 dark:border-slate-800">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <ExternalLinkIcon className="h-4 w-4" />
              Live demo
            </a>
          )}
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <GithubIcon className="h-4 w-4" />
            Source
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
