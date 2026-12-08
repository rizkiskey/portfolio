import { LEVELS, skillGroups, techStack } from "../data/skills";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// Three-segment bar that visualizes a skill level
function LevelMeter({ level }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex gap-1"
        role="img"
        aria-label={`Proficiency: ${LEVELS[level]}`}
      >
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1.5 w-6 rounded-full ${
              step <= level ? "bg-indigo-500" : "bg-slate-200 dark:bg-slate-700"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-slate-500 dark:text-slate-400">
        {LEVELS[level]}
      </span>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="bg-slate-50 py-24 dark:bg-slate-900/50">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Skills" title="Skills and tech stack" />

        {/* Skill categories */}
        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-lg font-semibold">{group.title}</h3>

              <ul className="mt-5 space-y-4">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <p className="mb-1.5 text-sm font-medium">{skill.name}</p>
                    <LevelMeter level={skill.level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech stack badges */}
        <div className="mt-12">
          <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-slate-500 lg:text-left dark:text-slate-400">
            Tools I use daily
          </h3>
          <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
            {techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export default Skills;
