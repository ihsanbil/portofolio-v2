# Ihsan Bilhaq — Portfolio

A production-ready personal portfolio built with **Next.js** (App Router), **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed to communicate expertise quickly and feel modern and human.

## Stack

- **Frontend:** Next.js 16, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Next.js API Routes (REST), server-side validation
- **Features:** Dark/light mode, responsive layout, contact form, project filtering

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx              # Home (all sections)
  layout.tsx            # Root layout, metadata, fonts
  api/
    projects/route.ts   # GET projects
    contact/route.ts    # POST contact form
components/
  layout/               # Navbar, Footer, ThemeProvider
  ui/                   # SectionHeading
  sections/             # Hero, About, Skills, Projects, Experience, InteractiveDemo, Contact
lib/
  data/                 # projects, skills, experience (seed data)
  services/             # projectService, contactService
  validations/          # contact validation & sanitization
  types/                # Shared TypeScript types
  utils/                # cn()
```

## API

- **GET `/api/projects`** — Returns the project list (optionally extend with query for category).
- **POST `/api/contact`** — Accepts `name`, `email`, `subject`, `message`; validates and returns success or validation errors.

## Contact form

Submissions are validated and sanitized on the server. To send real emails, add your provider (e.g. Nodemailer) in `lib/services/contactService.ts` and set `CONTACT_EMAIL` in `.env` (see `.env.example`).

## Build & deploy

```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or any Node host. No database required for the current setup.
