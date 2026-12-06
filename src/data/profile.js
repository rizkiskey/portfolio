// Single source of truth for personal info.
// Edit this file to personalize the whole site.
export const profile = {
  name: "Your Name",
  role: "Frontend Developer",
  tagline:
    "I build fast, accessible, and delightful web experiences with React and modern CSS.",
  location: "Jakarta, Indonesia",
  // Paragraphs shown in the About section, one string per paragraph
  about: [
    "I'm a frontend developer who enjoys turning ideas into clean, usable interfaces. I got started with HTML and CSS, and I've been hooked on building for the web ever since.",
    "These days I focus on React and Tailwind CSS, with an eye on performance, accessibility, and maintainable code. I like projects where design and engineering meet.",
    "Outside of work, you'll find me exploring new tools, reading about UI design, and drinking far too much coffee.",
  ],

  // Quick facts displayed as stat cards in the About section
  highlights: [
    { value: "2+", label: "Years of experience" },
    { value: "10+", label: "Projects completed" },
    { value: "5+", label: "Technologies used" },
  ],
  email: "you@example.com",
  // Formspree endpoint that receives the contact form submissions.
  // Create a form at https://formspree.io and paste its URL here.
  formEndpoint: "https://formspree.io/f/your-form-id",
  isAvailable: true, // Toggles the "Available for work" badge in the hero
  socials: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
  },
};
