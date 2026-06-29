# AUREN Labs Website

Bilingual corporate website for AUREN Labs and AUREN OS.

## Routes

- Traditional Chinese: `/zh-TW`
- English: `/en`
- Pages in both languages:
  - Home
  - AUREN OS
  - AUREN OS PRO
  - Wisdom Live
  - AIoT Ecosystem
  - Company
  - Contact / Pilot

## Project Structure

- `assets/`: source website visual assets, including logos, icons, product UI mockups, social preview images, and public downloads.
- `assets/brand/`: logo files, favicon files, and brand identity assets.
- `content/en/`: editable English website copy.
- `content/zh-TW/`: editable Traditional Chinese website copy.
- `deck-reference/`: company deck reference material only. Do not publish files from this folder unless explicitly instructed.
- `notes/`: internal planning documents, Codex prompts, QA notes, and launch checklists.
- `public/`: deployable static files served by the website.
- `app/`: Vinext/Next app routes and reusable React components.

The app imports bilingual copy through `app/content.ts`, but the editable source copy lives in `content/en/site.ts` and `content/zh-TW/site.ts`.

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

When local permissions restrict Wrangler config writes, run:

```bash
HOME=$PWD/work/home XDG_CONFIG_HOME=$PWD/work/config npm run dev
```

## Build

```bash
npm run build
```

## Deploy To Cloudflare Pages

1. Push this project to GitHub.
2. Create a Cloudflare Pages project connected to the repository.
3. Set the build command to `npm run build`.
4. Use the generated `dist` output from the Vinext/Sites build. Static assets are emitted under `dist/client`, and the worker output is emitted under `dist/server`.
5. Add the production domain `aurenlabs.ai`.

## Contact Form

The contact form is implemented as a frontend form. Its submission handler is marked as a TODO in `app/components/ContactForm.tsx` and should be connected to Cloudflare Pages Functions or a trusted form provider before launch.
