# unnyverse.org

Unny Nambudiripad's personal website. Built with Next.js as a fully static site and hosted on Vercel
(https://unnyverse.vercel.app). The code lives at https://github.com/unnyverse/unnyverse.
Every push to `main` publishes the live site; pushes to other branches get their own Vercel preview address.

## Unny: getting started

You only need to do this once on each computer.

1. Install the **Claude** desktop app from https://claude.ai/download and sign in.
2. Open the **Code** tab and choose a folder to work in (for example, your Documents folder).
3. Type: **Install Git and the GitHub CLI if I don't have them, sign me in to GitHub, and download
   https://github.com/unnyverse/unnyverse into this folder.**
4. When that's done, start a new session in the new **unnyverse** folder and type: **set me up**

Claude will install the rest, show you the website running on your computer, and walk you through previewing
and publishing a change.
After that, always open Claude in the `unnyverse` folder and just ask for what you want, e.g.
"Add a blog post about my triathlon" or "Add an event on December 19". Say "publish it" when it looks right.

## Developers

```bash
npm install
npm run dev      # preview at http://localhost:3000
npm run build    # static site written to out/
```

Content lives in `content/` (blog posts, pages, events) and `public/` (images, files).
Hosting settings (redirects from old addresses, the no-index header) are in `vercel.json`.
See `CLAUDE.md` for how the site is organized and how to make changes.
Skills in `.claude/skills/`: `setup`, `add-blog-post`, `add-event`.
