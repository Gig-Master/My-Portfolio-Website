# My Portfolio Website

The personal portfolio website of **James Njoroge**, a digital solution specialist based in Nairobi, Kenya.

## About the website

A five-page portfolio that presents James's services, projects and background, and makes it easy for visitors and clients to get in touch.

| Page | What it covers |
| --- | --- |
| **Home** | Introduction, featured projects and a call to action |
| **Services** | Web design and software development, search visibility, AI integration and automation, data analytics and visualisation |
| **Work** | Case studies and live demos, including the JnB Power Tools online store (M-Pesa enabled), the Career & Business Growth Management System, and restaurant, clinic and salon website demos |
| **About** | Background, education and certificates |
| **Contact** | A form that prepares a message for email or WhatsApp (no server or database needed) |

## About the developer

James Njoroge is a digital business consultant and AI data annotation specialist. He holds a BSc in Computer Science from Kirinyaga University, the Google Data Analytics Certificate, and software engineering training from PLP Academy. His work covers web and app development, automation, graphic design, Google My Business optimisation, social media management and AI, for local businesses and remote global roles.

> "Understand the challenge, apply the right technology and build solutions that make a meaningful difference."

## Languages and technologies

- **Languages:** TypeScript, TSX (React), CSS, HTML (server-rendered), JSON
- **Framework:** React 19 with TanStack Start and TanStack Router (file-based routing, server-side rendering)
- **Styling:** Tailwind CSS 4, tw-animate-css, Google Fonts (Cormorant Garamond, DM Sans)
- **UI components:** Radix UI primitives, shadcn/ui, Lucide icons
- **Build tooling:** Vite, Nitro
- **Quality tools:** ESLint, Prettier, Vitest, Testing Library

## Project structure

```
public/images/   All site images, referenced as /images/<file>
src/routes/      One file per page (index, services, work, about, contact)
src/components/  Shared layout and UI components
src/lib/         Helpers (site URL, error page)
src/styles.css   Global styles and theme
```

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:8080.

Other commands:

```sh
npm run build     # production build
npm run preview   # preview the production build
npm test          # run tests
npm run lint      # check code style
```

## Configuration

Set `VITE_SITE_URL` (for example `https://your-domain.com`) in your hosting environment so canonical, Open Graph and structured-data URLs point to the real domain.

## Deploy

The project deploys to Vercel: import the GitHub repository, set `VITE_SITE_URL`, and deploy.

## Push changes to GitHub

First time (connecting the project to the repository):

```sh
git init
git branch -M main
git add .
git commit -m "Initial commit: portfolio website"
git remote add origin https://github.com/Gig-Master/My-Portfolio-Website.git
git push -u origin main
```

Every later update:

```sh
git add .
git commit -m "Describe your change"
git push
```

## Contact

- WhatsApp: +254 704 116 291
- GitHub: [Gig-Master](https://github.com/Gig-Master)