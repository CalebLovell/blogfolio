# caleblovell.com

Caleb's personal website: a portfolio, a blog and a contact form.
Next.js (pages router), posts written in MDX, Tailwind CSS 4, hosted on Vercel at www.caleblovell.com.

## Commands

- `npm run dev`: the site on port 3000. Needs no keys, except to send contact messages
- `npm run check`: format, lint and type check. Run after every change
- `npm test`: tests of the contact form's code. `npm run test:e2e`: build, then browser tests
- `npm run screenshots`: retake the README's screenshots, and the picture of this site in the portfolio
- `npm run icons`: redraw the icons and social image

## Rules

- The posts in `posts/` are Caleb's own writing. Fix typos, but don't add opinions, warnings or updates without asking.
  Leave the Bogotá post untouched
- Keep the site's look, colors and wording unless a redesign was asked for
- Never send real email in tests. Browser tests answer `/api/contact` themselves
- Merging to `main` deploys to production. Commit messages follow Conventional Commits, which decide the version number
- No cookie banner, no tracking cookies, and no personal details in Plausible or Sentry
- The license is all rights reserved, so don't add code or images that can't be used under it

## Traps

- A post's address is its file name. Renaming the file breaks links to it, so "translyvania" stays misspelled
- `public/sitemap.xml` and `public/llms.txt` are made before each build by `scripts/generateSearchFiles.js`.
  A new page has to be added to its list
- The contact form sends through Gmail with `MY_EMAIL` and `MY_PASSWORD`. That can only be tried on a deployed site,
  and previews send real email too
- `src/utils/analytics.ts` event names must match the goals in Plausible's settings
- `public/googlec9ed95a5a097de62.html` proves to Google Search Console that the site is Caleb's. Don't remove it
- Pictures in a post need a width and height
