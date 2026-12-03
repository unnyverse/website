// Reads the site's content from the /content folder at build time.
// Blog posts and pages are plain HTML files with a small "front matter" header.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT, "posts");
const PAGES_DIR = path.join(CONTENT, "pages");

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  image?: string;
  excerpt?: string;
  html: string;
};

export type Page = {
  slug: string[];
  title: string;
  description?: string;
  html: string;
};

export type SiteEvent = {
  slug: string;
  title: string;
  start: string; // ISO local time, e.g. 2026-09-05T08:15
  end?: string;
  location?: string;
  mapUrl?: string;
  /** Set for events Unny is attending but not hosting: who is putting it on. */
  hostedBy?: string;
  /** Link to the event's own page (tickets, RSVP, details). */
  url?: string;
  html: string;
};

function readHtml(file: string) {
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { data, html: content.trim() };
}

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".html"))
    .map((f) => {
      const { data, html } = readHtml(path.join(POSTS_DIR, f));
      return {
        slug: f.replace(/\.html$/, ""),
        title: String(data.title ?? "Untitled"),
        date: String(data.date ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        // No image listed? Use the first picture in the post, if there is one.
        image: data.image ? String(data.image) : html.match(/<img[^>]+src="([^"]+)"/)?.[1],
        excerpt: data.excerpt ? String(data.excerpt) : undefined,
        html,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of getAllPosts()) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count);
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : e.name.endsWith(".html") ? [full] : [];
  });
}

// A page with `private: true` in its front matter is left off the site (the file stays in content/).
export function getAllPages(): Page[] {
  return walk(PAGES_DIR).flatMap((file) => {
    const { data, html } = readHtml(file);
    if (data.private === true) return [];
    const rel = path.relative(PAGES_DIR, file).replace(/\\/g, "/").replace(/\.html$/, "");
    return [
      {
        slug: rel.split("/"),
        title: String(data.title ?? rel),
        description: data.description ? String(data.description) : undefined,
        html,
      },
    ];
  });
}

export function getPage(slug: string[]): Page | undefined {
  const key = slug.join("/");
  return getAllPages().find((p) => p.slug.join("/") === key);
}

export function getEvents(): SiteEvent[] {
  const file = path.join(CONTENT, "events.json");
  const events = JSON.parse(fs.readFileSync(file, "utf8")) as SiteEvent[];
  return events.sort((a, b) => b.start.localeCompare(a.start));
}

export function formatDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
