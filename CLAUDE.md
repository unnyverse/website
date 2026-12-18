@AGENTS.md

# Unny's website (unnyverse.org)

Personal website for Unny Nambudiripad. Unny maintains it with Claude, so keep things simple: content is plain
files, and most changes should only touch `content/` and `public/`.

## How it's built

- Next.js (App Router) with `output: "export"`: `npm run build` writes a plain static site to `out/`.
- Hosted on Unny's own **Vercel** account (team `unnyverse`, project `unnyverse`, address
  https://unnyverse.vercel.app), connected to Unny's GitHub repo `unnyverse/website`. Every push to `main` builds and
  publishes the live site, usually within a minute or two. Pushes to any other branch get a separate preview
  address and don't touch the live site.
- unnyverse.org points to this Vercel site (since December 2026). The domain is still registered and its DNS is
  managed at Squarespace, and email runs on Proton Mail, so don't touch those records unless he asks. unnypn.org
  redirects here (set up in Vercel); its old addresses are mapped in `vercel.json`.
- Until December 2026 the site was built from Trent's copy, `satrent/unnyverse` (kept here as the `trent`
  remote). It no longer gets updates; push only to `origin`.
- `vercel.json` holds the hosting settings that Next.js's static export can't: redirects from old addresses
  and response headers. Don't add `redirects`/`headers` to `next.config.ts`; static export ignores them.
- No database, no CMS, no server code. Everything is read from files at build time by `lib/content.ts`.
- Search engines may index the site (the "don't index" setting and header were removed in December 2026).

## Where things are

| What | Where |
| --- | --- |
| Blog posts | `content/posts/<slug>.html` → `/blog/<slug>/` (HTML with a front matter header) |
| Pages | `content/pages/<path>.html` → `/<path>/`, e.g. `content/pages/resources/cashew-queso.html` |
| Home page text | `content/pages/about.html` (shown on `/` under the hero, and on `/about/`) |
| Home hero (photo, "Hello, my name is Unny", buttons) | `app/page.tsx` |
| Events | `content/events.json` |
| Kidney donation page | `app/kidney/page.tsx` (lists posts tagged `kidney`) |
| Menu (header + footer) | `app/layout.tsx` |
| Images and files | `public/images/...`, `public/files/...` |
| Look and feel | `app/globals.css` |
| Old-URL redirects, response headers | `vercel.json` (`redirects`, `headers`) |

## Common tasks

- New blog post: use the `add-blog-post` skill.
- New or changed event: use the `add-event` skill.
- New page: create `content/pages/<name>.html` with a `title` in the front matter; it appears at `/<name>/`.
  Link to it from the footer (`app/layout.tsx`) or another page if people need to find it.
- Edit text: edit the matching file in `content/`.

## Working with Unny

Unny maintains the site himself with Claude Code and is not a developer.

- Talk in plain language. Describe changes by what he'll see on the site, not by file or code.
- At the start of a session, run `git pull` so you have changes Trent or another computer made.
  If tools are missing or something won't run, use the `setup` skill.
- Show changes in the preview (`npm run dev`, http://localhost:3000) before publishing.
- "Publish" (or "make it live", "push it") means: `npm run build` and `npm run lint` pass, then commit with a
  short, plain message and `git push` to `main`. Vercel puts it live a minute or two later. Don't publish without
  him asking, and tell him when it's done.
- If a push is rejected because GitHub has newer changes, `git pull --rebase` and push again. If that conflicts or
  anything else looks risky, stop and suggest he ask Trent.
- Don't change the site's code (`app/`, `lib/`, `components/`, config) for content requests. If he asks for a new
  feature or design change, it's fine to do it, but explain what you're changing and keep it small.

## Rules

- Content HTML is plain: no `class`/`style` attributes, every `img` has meaningful `alt` text.
- Use trailing slashes in internal links (`/blog/`, `/events/`) to match the static export.
- Shrink photos to about 1600px wide before adding them (see the add-blog-post skill).
- Before committing, run `npm run build` and `npm run lint`; both must pass.
- Content in `content/` was migrated from the old sites (unnypn.org on WordPress, unnyverse.org on Squarespace)
  in November 2026. `originalUrl` in front matter records where each piece came from.
