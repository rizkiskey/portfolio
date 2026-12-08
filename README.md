# Personal Portfolio

A responsive personal portfolio website with dark and light mode, built with React and Tailwind CSS.

**Live site:** https://<your-username>.github.io/portfolio/

![Portfolio preview](docs/preview.png)

## Features

- Hero section with call-to-action buttons and social links
- About me with bio and highlight stats
- Skills grouped by category with proficiency levels, plus a tech stack list
- Project showcase with a technology filter
- Contact form powered by Formspree, with a honeypot for spam protection
- Dark and light mode that follows the system preference and remembers the user's choice
- Fully responsive layout
- Accessibility: skip link, visible focus states, keyboard-friendly menu, reduced motion support
- SEO meta tags and Open Graph previews

## Tech Stack

- [React](https://react.dev) with [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) v4
- JavaScript, HTML, CSS
- GitHub Actions and GitHub Pages for deployment

## Getting Started

Requirements: Node.js 20.19+ (or 22.12+) and npm.

    git clone https://github.com/<your-username>/portfolio.git
    cd portfolio
    npm install
    npm run dev

### Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the development server        |
| `npm run build`   | Create a production build in `dist` |
| `npm run preview` | Preview the production build        |

## Customization

All content lives in `src/data/`, so you rarely need to touch the components.

- `profile.js`: name, role, tagline, bio, highlights, email, social links, and the contact form endpoint
- `skills.js`: skill categories, levels, and tech stack badges
- `projects.js`: project cards. Filter buttons are generated from each project's `tags`

### Contact form

The form submits to [Formspree](https://formspree.io). Create a form there and set `formEndpoint` in `src/data/profile.js` to your form URL.

## Project Structure

    src/
    ├── components/   UI components (Navbar, Hero, About, Skills, Projects, Contact, ...)
    ├── data/         Editable content (profile, skills, projects)
    ├── hooks/        Custom hooks (useTheme)
    ├── App.jsx       Page composition
    ├── index.css     Tailwind import and global styles
    └── main.jsx      App entry point

## Deployment

The site deploys automatically to GitHub Pages on every push to `main` through the workflow in `.github/workflows/deploy.yml`.

To deploy your own copy:

1. Set `base` in `vite.config.js` to `"/<your-repo-name>/"`.
2. In the repository, go to **Settings → Pages** and set the source to **GitHub Actions**.
3. Push to `main`.

## Roadmap

- [x] Project setup
- [x] Layout and dark/light mode
- [x] Hero section
- [x] About me
- [x] Skills and tech stack
- [x] Project showcase
- [x] Contact form
- [x] Polish (accessibility, SEO, animations)
- [x] Deployment

## License

Released under the [MIT License](LICENSE).
