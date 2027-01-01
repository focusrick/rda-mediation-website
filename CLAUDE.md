# RDA Mediation website

Website mock-up for RDA Mediation LLC, the mediation firm of Rick De Aguiar, Esq.
Live at https://rda-mediation-mockup.vercel.app

## Who you are working with
Rick (the mediator) and Ricky (who set this up) both edit this site, each with their own Claude.
Neither is a developer. Use plain words, keep replies short, and do the technical steps yourself.

## How to make a change
1. Get the latest version first (`git pull`), so you don't undo the other person's work.
2. Make only the change that was asked for.
3. Look at the page on a computer size and a phone size.
4. Put it live: commit to `main` and push. Vercel publishes `main` by itself in about a minute. If you can only push a branch, open a pull request and merge it into `main`.
5. Open the live site, confirm the change is there, and send the link.

Asking for a change is the go-ahead to put it live. Ask first only if the request is unclear, would remove a whole page or section, or conflicts with the rules below.
If a push is rejected, pull and combine both changes. Never force-push.
To undo a change, revert that commit and push.

## Rules for the wording
- The certification always reads: "Florida Supreme Court Certified Circuit, County, and Family Mediator".
- Never invent facts, numbers, credentials, or reviews. Ask Rick.
- Rick is neutral. Nothing on the site should sound like legal advice or like he takes a side.
- No fees are shown. The site is in English only for now.
- "Florida Supreme Court Qualified Arbitrator" stays in the credentials list only.
- Point out wording that may need a check against Florida Bar or mediator advertising rules.

## Rules for the look
- Clean, minimalist, high-end, with lots of white space. Font: Montserrat.
- Colors: #102840, #1c3d62, #2d5f98, #5994cd, #a8c9e9.
- Never stretch, recolor, or redraw the logo.

## How it is built
Plain HTML, no build step: `index.html`, `practice-areas.html`, `about.html`, `schedule.html`, plus `style.css`, `site.js`, and `img/`.
The header, footer, and closing section are repeated in every page, so change them in all four (the schedule page has no closing section).
The phone number lives only in `site.js`, split up to keep spam bots from finding it. Never write the phone number or an email address into a page.

## Not ready for launch yet
- The form on the schedule page is a demo and sends nothing.
- Pages are hidden from Google (`noindex` in every page and in `vercel.json`).
- The real domain is not connected.
Do these only when Rick and Ricky both say the site is ready to launch.

Keep passwords, client names, and case details out of this folder.
