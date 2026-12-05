import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500 sm:px-6 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name}. Built with React and
        Tailwind CSS.
      </div>
    </footer>
  );
}

export default Footer;
