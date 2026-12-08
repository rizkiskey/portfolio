import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";
import { MailIcon } from "./icons";
import Reveal from "./Reveal";

function About() {
  // Initials used as a placeholder avatar until a real photo is added
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section id="about" className="py-24">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="About me" title="A little bit about myself" />

        <div className="grid items-start gap-12 lg:grid-cols-3">
          {/* Avatar and quick info */}
          <div className="flex flex-col items-center gap-6 lg:items-start">
            <div
              aria-hidden="true"
              className="flex h-40 w-40 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 text-5xl font-bold text-white shadow-xl shadow-indigo-500/25"
            >
              {initials}
            </div>

            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Location:{" "}
                </span>
                {profile.location}
              </li>
              <li className="flex items-center gap-2">
                <MailIcon className="h-4 w-4 text-indigo-500" />
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-indigo-500 dark:hover:text-indigo-400"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Bio and highlights */}
          <div className="lg:col-span-2">
            <div className="space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {profile.highlights.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-5 text-center dark:border-slate-800 dark:bg-slate-900"
                >
                  <dt className="order-2 mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {label}
                  </dt>
                  <dd className="text-3xl font-extrabold text-indigo-500 dark:text-indigo-400">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default About;
