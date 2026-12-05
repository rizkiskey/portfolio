import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon, MailIcon, ArrowDownIcon } from "./icons";

// Social links shown under the call-to-action buttons
const SOCIAL_LINKS = [
  { label: "GitHub", href: profile.socials.github, icon: GithubIcon },
  { label: "LinkedIn", href: profile.socials.linkedin, icon: LinkedinIcon },
  { label: "Email", href: `mailto:${profile.email}`, icon: MailIcon },
];

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      {/* Decorative blurred blobs, hidden from assistive tech */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-500/20" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-20 text-center sm:px-6 lg:text-left">
        {profile.isAvailable && (
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </p>
        )}

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
          Hi, I'm{" "}
          <span className="bg-linear-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
            {profile.name}
          </span>
        </h1>

        <h2 className="mt-4 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-300">
          {profile.role}
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 sm:text-lg lg:mx-0 dark:text-slate-400">
          {profile.tagline}
        </p>

        {/* Call-to-action buttons */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-600 sm:w-auto"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold transition hover:border-indigo-500 hover:text-indigo-500 sm:w-auto dark:border-slate-700 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
          >
            Contact me
          </a>
        </div>

        {/* Social links */}
        <ul className="mt-8 flex items-center justify-center gap-2 lg:justify-start">
          {SOCIAL_LINKS.map(({ label, href, icon: SocialIcon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex rounded-lg p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                <SocialIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll hint, only on larger screens */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-bounce text-slate-400 hover:text-indigo-500 md:block"
      >
        <ArrowDownIcon />
      </a>
    </section>
  );
}

export default Hero;
