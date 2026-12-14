# Handoff: billyammm-portfolio

_Last updated: 2026-12-14, with the reworded About timeline._

## Current state

The site is live. It deploys from `main`, which includes the DeckSync project card. The build and lint both pass.

| | |
| --- | --- |
| Live site | https://billyammm-portfolio.vercel.app |
| Repo | https://github.com/Billyammm/billyammm-portfolio |
| Vercel project | `billyammm-portfolio` |
| Stack | Next.js 16, React 19, Tailwind CSS 4, Framer Motion |

**Pushing to `main` deploys to production.** There are no environment variables and no tests; check changes with `npm run lint` and `npm run build`.

The local folder and `package.json` are named `eportfolio-yumm`. A duplicate Vercel project with that name was deleted on 2026-12-12. If you run `vercel` in this folder, link it to `billyammm-portfolio` so the duplicate isn't created again.

## Completed

- **Removed** the unused `public/projects/closetx-admin.webp`.
- **SK Express Desk text verified** against its README and code. The vault highlight now mentions uploading your own
  PDF forms and placing fields, and the stack lists Dexie and pdf.js.
- **DeckSync project card (2026-12-12):** entry in `src/data/portfolio.ts` and screenshot `public/projects/decksync.webp`. The card and pop-up were checked in Chrome at 375, 768, 1024 and 1440px, with no clipped text or sideways scrolling.

- **Adaptability story (2026-12-13):** tagline in the hero (`identity.tagline`) and a "How I got here" timeline on the About page (`journey`). Lint and build pass; checked at 375 and 1440px.
- **Phone sideways scroll fixed (2026-12-13):** the glow behind the hero portrait made the home page 399px wide on a 375px screen. `src/app/page.tsx` now clips it; checked at 320, 375, 768 and 1440px.
- **Floating contact button (2026-12-14):** `src/components/ContactWidget.tsx`, bottom right on every page except Contact.
  It opens a chat-style panel of contact links. The footer has extra space below it so the button never covers its icons.
  Lint and build pass; checked at 320, 375 and 1280px, in both accent modes and with the keyboard.
- **About timeline reworded (2026-12-14):** the DeckSync entry is gone and the section is now "What I bring to projects".
  Lint and build pass; checked at 375 and 1280px.

## Status & decisions

- **The About timeline is general remarks, not stories.** Billy asked for what each experience taught that applies to
  projects, such as seeing issues coming. Keep entries to one or two sentences.
- **The contact button lists links only.** Billy chose this over a message form or live chat.

- **The story shows, it doesn't claim.** Every timeline entry comes from the CV, the project repos or Billy. Billy confirmed that DeckSync came from problems seen as boat crew. Keep new entries to real, checkable moments.
- **DeckSync sits second,** after ClosetX and next to the other offline-first app. It uses the standard card, not a special featured one.
- **DeckSync wording follows its own README.** The A4 manifest is "designed for" Coast Guard and tourism clearance. It is a draft, not an official form, and the app hasn't been tried on real tablets or a thermal printer. Don't strengthen these claims until that changes.
- **CV stays as is.** SK Express Desk and San Teodoro TODA Express are deliberately not on `cv/cv.html`: the CV
  already fills 2 A4 pages, and adding them made it 3. Revisit only if something else on the CV is cut. DeckSync isn't on it either.

## Where things are

| To change | Edit |
| --- | --- |
| Bio, tagline, timeline, skills, services, projects, certifications, links | `src/data/portfolio.ts` |
| A page | `src/app/<page>/page.tsx`, which renders the matching file in `src/components/` |
| Navbar, footer, preloader (shared by all pages) | `src/components/SiteShell.tsx` |
| Project cards and their pop-up | `src/components/Projects.tsx`, `src/components/ProjectModal.tsx` |
| Contact links (hero, footer, Contact page, floating button) | `socials` in `src/components/ui.tsx` |
| CV | `cv/cv.html`, then re-export `public/cv.pdf` (command in `README.md`) |

A new page also needs an entry in `src/app/sitemap.ts` and in the navbar links.

Before writing Next.js code, read `AGENTS.md`: this version differs from older ones.

## Add a project

1. Save a landscape screenshot, about 1600px wide, as `public/projects/<slug>.webp`. Cards crop it from the top.
2. Add an entry to `projects` in `src/data/portfolio.ts`. Cards appear in array order. `live`, `repo` and `apk` are optional, and each one adds an icon link.
3. Run `npm run build`, then push to `main`.

## Projects shown, in order

| Project | Live | Repo |
| --- | --- | --- |
| ClosetX (capstone) | https://closetxapp.vercel.app | `Billyammm/ClosetX` |
| DeckSync | https://decksync.vercel.app | `Billyammm/decksync` |
| SK Express Desk | https://sk-express-desk.vercel.app | `Billyammm/sk-express-desk` |
| San Teodoro TODA Express | https://san-teodoro-toda.vercel.app | `Billyammm/san-teodoro-toda` |
| JCCHUA & Associates (team) | https://architectrealtor.vercel.app | `Abacan01/archi` |
| Buceo Anilao Resort | https://buceo-anilao-resort.vercel.app | Not linked |

The ClosetX card links to a specific APK release (v1.1.8). Update `apk` when a new version is released.

## Next steps

- **Add Facebook and Instagram** to `socials` in `src/components/ui.tsx` once Billy sends the links. Recheck the hero,
  footer and Contact page, which show the same list.
- **Buceo Anilao has no repo link.** Its repo is private; add `repo` only if the code becomes public.
- **Small layout flaw:** at 1024px wide, "Read More" on the ClosetX card wraps to two lines because that card has three link icons.
