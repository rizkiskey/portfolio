// Single source of truth for personal info.
// Edit this file to personalize the whole site.
export const profile = {
  name: "Your Name",
  role: "Frontend Developer",
  tagline:
    "I build fast, accessible, and delightful web experiences with React and modern CSS.",
  location: "Jakarta, Indonesia",
  email: "you@example.com",
  isAvailable: true, // Toggles the "Available for work" badge in the hero
  socials: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-username",
  },
};

export function ExternalLinkIcon(props) {
  return (
    <Icon {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </Icon>
  );
}
