# Suphachet Kanthanee — Portfolio

A bilingual, dark-mode portfolio for a Senior Front-End Developer. Built with Svelte and Vite.

## Highlights

- English and Thai content with saved language preference
- Responsive desktop and mobile navigation
- Curated featured projects and compact project archive
- Accessible focus states, semantic sections and reduced-motion support
- Data-driven content in a single file

## Development

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Updating content

Edit `src/lib/data.js` to update profile details, experience, projects, skills, education and certificates.

The Certificates section is included but remains hidden while `certificates` is empty. Add verified certificate records to make it appear automatically.

Static profile, portfolio and résumé assets live in `public/`.

## Google Analytics

Copy `.env.example` to `.env.local` and replace the placeholder with the GA4 Measurement ID:

```bash
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

For production, configure the same environment variable in the hosting provider and rebuild the site. Analytics is not loaded when the variable is missing.

Tracked custom events: `resume_download`, `contact_click`, `project_open` and `outbound_click`.
