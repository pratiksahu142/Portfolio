<h1 align="center">Pratik Sahu | Personal Portfolio</h1>

<p align="center">
  <a href="https://pratiksahu142.github.io/Portfolio/"><img alt="Visit portfolio" src="https://img.shields.io/badge/Portfolio-Live-00766f?style=flat-square"></a>
  <img alt="React 18" src="https://img.shields.io/badge/React-18-102039?style=flat-square&amp;logo=react">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-102039?style=flat-square&amp;logo=tailwindcss">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub_Pages-102039?style=flat-square&amp;logo=github">
</p>

<p align="center"><a href="https://pratiksahu142.github.io/Portfolio/"><strong>Visit my portfolio ↗</strong></a></p>

I’m a Software Development Engineer II at Amazon in Seattle. I build distributed systems, AI agents, and machine learning infrastructure that help Amazon sellers grow their businesses.

This portfolio brings together my work in AI and banking, selected engineering projects, and education at Northeastern University.

## Preview

<p align="center">
  <a href="docs/images/desktop.png"><img src="docs/images/desktop.png" width="78%" alt="Desktop homepage in dark mode with my introduction, portrait, and career highlights"></a>
  <a href="docs/images/mobile.png"><img src="docs/images/mobile.png" width="20%" alt="Mobile homepage in light mode with a compact menu and stacked layout"></a>
</p>

## Features

- Responsive layouts with a saved light or dark theme
- Career timeline, featured projects, and technical skills grouped by domain
- Downloadable résumé, social profiles, and a contact form
- Keyboard navigation, reduced motion support, and structured data for search engines

## Tech stack

| Area | Tools |
| --- | --- |
| Interface | React 18, JavaScript, React Icons |
| Styling | Tailwind CSS, custom CSS |
| Contact form | Getform |
| Testing | Jest, React Testing Library |
| Build and hosting | Create React App, GitHub Pages |

## Run locally

With Node.js and npm installed, run these commands in a macOS or Linux terminal.

```sh
git clone https://github.com/pratiksahu142/Portfolio.git
cd Portfolio
npm ci
PUBLIC_URL=/ npm start
```

Open [localhost:3000](http://localhost:3000). The local contact form uses the live Getform endpoint.

## Update content

Edit [profile and education](src/data/profile.js), [experience](src/data/experience.js), [projects](src/data/projects.js), or [skills](src/data/skills.js). The first experience entry supplies the homepage role and employer. Keep the [search and sharing metadata](public/index.html) in sync when those change.

Replace [the résumé](public/resume.pdf) or [the portrait](public/portrait.jpeg) without changing the filenames.

## Test and deploy

Run the test suite once and build the production site.

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

To publish from a checkout with push access to the Portfolio repository, run the following command.

```sh
npm run deploy
```

The deploy script rebuilds the site for `/Portfolio/` and publishes the contents of `build/` to the `gh-pages` branch.

## Connect

[LinkedIn](https://www.linkedin.com/in/pratik-sahu-051752116) · [GitHub](https://github.com/pratiksahu142) · [LeetCode](https://leetcode.com/pratiksahu142/)

© 2026 Pratik Sahu
