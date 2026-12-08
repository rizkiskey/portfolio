// Consistent heading used at the top of every content section
function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-12 text-center lg:text-left">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}

export default SectionHeading;
