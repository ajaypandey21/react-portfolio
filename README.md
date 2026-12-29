# Ajay Pandey – Portfolio

A one-page portfolio built with React, Vite and TypeScript. It is set like a printed book: one typeface (EB Garamond), a title page, a contents table, chapters, framed plates and margin notes. The styling is plain CSS, and the font is bundled with the site, so the page makes no requests to a font service.

## Quick start

```bash
npm install
npm run dev
```

`npm run build` makes the production build in `dist/`. The contact form posts to the small Express server in `server/` (`POST /api/contact`, mail sent through Resend); set `VITE_API_BASE_URL` to its address.

## Changing what the site says

Everything on the page comes from `src/content/index.ts`: the profile, projects, jobs, skills, education and certifications. It mirrors the resume.

- **A new project** – add an entry to `projects`. Give it `photos` (files in `public/photos/`), or a `figure` if it has no screen to show.
- **Resume PDF** – replace `public/Ajay_Resume.pdf`.
- **Portrait** – put a photo in `public/photos/` and set `profile.portrait` to its path. It appears as a frontispiece beside the title page.
- **Diagrams** – `src/figures/` (the RAG pipeline and the agent loop).

## Folder structure

```
src/
├── content/    # everything the site says
├── folio/      # the page and its stylesheet
├── figures/    # line diagrams used in the project entries
├── lib/        # the contact form hook
└── App.tsx
```

The colours are custom properties at the top of `src/folio/folio.css` (paper, ink and an oxblood accent).
