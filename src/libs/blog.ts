import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO string
  description: string;
  image?: string;
  content: string;
};

function toISO(value: unknown): string {
  const d = value instanceof Date ? value : new Date(String(value ?? ""));
  return isNaN(d.getTime()) ? new Date(0).toISOString() : d.toISOString();
}

function readPost(file: string): BlogPost | null {
  const fileName = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  if (data.draft === true) return null;
  // Optional web address from the editor; falls back to the file name.
  const custom = String(data.permalink ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const slug = custom || fileName;
  return {
    slug,
    title: String(data.title ?? fileName),
    date: toISO(data.date),
    description: String(data.description ?? ""),
    image: data.image ? String(data.image) : undefined,
    content,
  };
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
