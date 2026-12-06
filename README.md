# ABHINAV.SYS

A browser-based engineering portfolio with a power screen, lock screen and seven desktop applications. Visitors can also go directly to /about, /projects, /experience, /skills, /contact, /terminal or /settings.

## Run locally

Use Node.js 22.12 or newer. Install with `npm ci`, then run `npm run dev`. Run `npm run build` for a strict TypeScript check and production build. Serve the result with `npm run preview`. The included Vercel rewrite supports direct application links.

## Edit the portfolio

Edit [src/data/portfolio.ts](src/data/portfolio.ts). The types in [src/data/types.ts](src/data/types.ts) describe each record.

| Export | What it controls |
| --- | --- |
| profile | Name, role, introduction, photo, location, education and engineering interests |
| projects | Explorer cards, project detail links, categories, technologies, previews and virtual project files |
| experience and milestones | Professional roles, contributions and achievements |
| skillGroups | Package Manager categories and skills |
| contacts | Network destinations, email composition and virtual contact files |
| interests | Personal interests in System Info |

Add, edit or remove records in these collections. Keep project and contact IDs unique. Keep a project's ID stable to preserve links such as /projects/proj-001. Omit unavailable links or optional details. Put replacement profile photos in public and reference them with a root-relative path. For contacts, use an HTTPS profile URL for a link or a plain email address for email.

Appearance is saved in local storage. Window state, command history and the virtual working directory are saved in session storage. The terminal interprets a fixed set of portfolio commands. External previews load on demand.

## Browser tests

Run `npm run build`, install the browser with `npx playwright install chromium`, then run `npm run test:e2e`. To use installed Microsoft Edge, set the PLAYWRIGHT_CHANNEL environment variable to msedge.
