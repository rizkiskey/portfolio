# Personal Portfolio

A responsive personal portfolio website built with React and Tailwind CSS.

## Tech Stack

- React (Vite)
- Tailwind CSS
- JavaScript, HTML, CSS

## Getting Started

    npm install
    npm run dev

## Customization

All personal info (name, role, social links) lives in `src/data/profile.js`.
Bio text and highlight stats are also in `src/data/profile.js` (`about` and `highlights`).
Skills, levels, and tech stack badges are in `src/data/skills.js`.
Projects are listed in `src/data/projects.js`. Filter buttons are generated from each project's `tags`.

### Contact form

The form submits to [Formspree](https://formspree.io). Create a form there and
set `formEndpoint` in `src/data/profile.js` to your form URL.

## Roadmap

- [x] Project setup
- [x] Layout and dark/light mode
- [x] Hero section
- [x] About me
- [x] Skills and tech stack
- [x] Project showcase
- [x] Contact form
- [x] Polish (accessibility, SEO, animations)
- [ ] Deployment
