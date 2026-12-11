# billyammm-portfolio

Full-stack web & mobile developer and gamer e-portfolio

Live: https://billyammm-portfolio.vercel.app

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

All content (bio, skills, services, projects, links) lives in `src/data/portfolio.ts`.
The hero photo is `public/profile.png` (`identity.avatar`); the CV source is `cv/cv.html`; re-export it to `public/cv.pdf` with `msedge --headless --no-pdf-header-footer --print-to-pdf=public/cv.pdf cv/cv.html`.
