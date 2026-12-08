import { useState } from "react";
import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";
import Reveal from "./Reveal";

// Possible states of the form submission
const STATUS = {
  IDLE: "idle",
  SENDING: "sending",
  SUCCESS: "success",
  ERROR: "error",
};

// Shared styles for text inputs and the textarea
const fieldClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-700 dark:bg-slate-900 dark:placeholder:text-slate-500";

function Contact() {
  const [status, setStatus] = useState(STATUS.IDLE);

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Keep a reference: the event target is not safe to read after an await
    const form = event.currentTarget;
    setStatus(STATUS.SENDING);

    try {
      const response = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (response.ok) {
        form.reset();
        setStatus(STATUS.SUCCESS);
      } else {
        setStatus(STATUS.ERROR);
      }
    } catch {
      // Network failure or blocked request
      setStatus(STATUS.ERROR);
    }
  };

  const isSending = status === STATUS.SENDING;

  return (
    <section id="contact" className="bg-slate-50 py-24 dark:bg-slate-900/50">
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Contact" title="Let's work together" />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="text-center lg:col-span-2 lg:text-left">
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              Have a project in mind or just want to say hi? Fill in the form
              and I'll get back to you as soon as I can.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <MailIcon className="h-5 w-5 text-indigo-500" />
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-indigo-500 dark:hover:text-indigo-400"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <GithubIcon className="h-5 w-5 text-indigo-500" />
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-500 dark:hover:text-indigo-400"
                >
                  GitHub
                </a>
              </li>
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <LinkedinIcon className="h-5 w-5 text-indigo-500" />
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-indigo-500 dark:hover:text-indigo-400"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Jane Doe"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="jane@example.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                minLength={10}
                placeholder="Tell me about your project..."
                className={`${fieldClass} resize-y`}
              />
            </div>

            {/* Honeypot: hidden from people, bots tend to fill it in and get ignored */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <button
              type="submit"
              disabled={isSending}
              className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSending ? "Sending..." : "Send message"}
            </button>

            {/* Status messages, announced to screen readers */}
            <div aria-live="polite" className="min-h-5 text-sm">
              {status === STATUS.SUCCESS && (
                <p className="text-emerald-600 dark:text-emerald-400">
                  Thanks! Your message has been sent.
                </p>
              )}
              {status === STATUS.ERROR && (
                <p className="text-red-600 dark:text-red-400">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}

export default Contact;
