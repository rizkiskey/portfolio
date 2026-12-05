// Proficiency levels. The numeric value drives the level meter (1 to 3 filled bars).
export const LEVELS = {
  1: "Beginner",
  2: "Intermediate",
  3: "Advanced",
};

// Skills grouped by category. Edit names and levels to match your own experience.
export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML & CSS", level: 3 },
      { name: "JavaScript (ES6+)", level: 3 },
      { name: "React", level: 3 },
      { name: "Tailwind CSS", level: 3 },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub", level: 2 },
      { name: "Vite", level: 2 },
      { name: "Figma", level: 2 },
      { name: "Testing (Vitest)", level: 1 },
    ],
  },
  {
    title: "Backend & Other",
    skills: [
      { name: "Node.js", level: 2 },
      { name: "REST APIs", level: 2 },
      { name: "Accessibility (a11y)", level: 2 },
      { name: "TypeScript", level: 1 },
    ],
  },
];

// Shown as badges below the skill cards
export const techStack = [
  "React",
  "Vite",
  "Tailwind CSS",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Git",
  "GitHub",
  "Node.js",
  "Figma",
];
