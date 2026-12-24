# hamsathul.com

Portfolio of Hamsathul Haris. React and Vite, with a Three.js scene on the home page. Every page is prerendered to static HTML at build time.

```bash
npm install
npm run dev      # local site
npm test         # checks the project data and the filter
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/
```

## Change the content

- **Projects:** `src/data/projects.json`. Each entry becomes a row in the list and a page at `/work/<slug>`.
- **Images:** `public/shots/<name>.webp` (up to 1440px wide) and `<name>-sm.webp` (640px wide).
- **Everything else:** `src/data/profile.js` holds the featured projects, services, career, awards and links.
