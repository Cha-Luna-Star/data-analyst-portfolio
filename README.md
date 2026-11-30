# Data Analyst Portfolio

A static React and TypeScript portfolio with six sample case studies. All included project figures are synthetic, and the examples do not claim personal project experience.

## Installation

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Open the local address Vite prints. The production output is in `dist/`.

## Configuration

- Edit `src/config/profile.ts` to set the name, professional summary, contact links, photo URL, and timeline. For a local photo, put an optimized image in `public/` and use its root-relative path.
- Edit `src/config/skills.ts` to reflect your own toolkit. The starter categories follow the portfolio brief.
- Edit earned certification names, issuers, and ISO issuance dates in `src/config/certifications.ts`. To supply approved certificate links locally, copy `.env.example` to `.env.local` and fill in the corresponding URLs. Vite exposes `VITE_` variables to site visitors when built, so configure only links approved for sharing. Add an optional approved preview image through the certificate configuration.
- Edit `src/config/personal-projects.ts` to update project titles, academic or personal classification, descriptions, tools, and repository links.
- Edit `src/config/projects.ts` to update project narratives, chart rows, and optional GitHub repository links. Keep the sample label for examples and synthetic data. The case study chart, CSV, and report use the same rows.
- The online resume and PDF are assembled from the same profile, skills, timeline, and certification configuration. The built-in PDF uses Helvetica and transliterates accented characters where possible. For other scripts, use a custom PDF with embedded fonts.
- After setting a professional email address, the contact form opens a draft in the visitor's email app. Visitors review and send it there.
- Update `index.html` for your metadata and add public Open Graph image and page URLs when available. Adjust theme tokens in `src/style.css`.

## Vercel deployment

Push the source to a Git repository and import it into Vercel. Choose the Vite preset, use `npm run build`, and set the output directory to `dist`. The included `vercel.json` rewrites case study URLs to the app entry point so they work when opened directly. The site runs without a backend. Certificate URL variables are optional.
