
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentProps } from "react";
import ReactMarkdown, { type ExtraProps } from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPost, formatDate } from "@/libs/blog";
import ReadingProgress from "@/components/blogs/ReadingProgress";
import { LucideNewspaper, LucideUserRoundPen } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: `${post.title} | Access Finmart`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: post.image ? [post.image] : undefined,
    },
  };
}

// Renders the editor's "Highlight box" and "Link button" blocks.
function Block({ children, node, ...props }: ComponentProps<"pre"> & ExtraProps) {
  const code = node?.children[0];
  if (code?.type === "element") {
    const type = String(code.properties.className ?? "");
    const text = code.children[0]?.type === "text" ? code.children[0].value.trim() : "";
    if (type === "language-callout") {
      return (
        <div className="not-prose my-8 whitespace-pre-line rounded-xl border-l-4 border-amber-500 bg-amber-50 px-6 py-4 leading-8 text-slate-800">
          {text}
        </div>
      );
    }
    if (type === "language-button") {
      const [label, url = ""] = text.split("\n");
      if (/^(https?:\/\/|\/|tel:|mailto:)/.test(url.trim())) {
        return (
          <p className="not-prose my-8">
            <a href={url.trim()} className="inline-block rounded-lg bg-blue-950 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800">
              {label}
            </a>
          </p>
        );
      }
    }
  }
  return <pre {...props}>{children}</pre>;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-white">
      <ReadingProgress />

      {/* Article Header */}
      <section className="bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-12 lg:pt-12 lg:pb-16">

          <div className="flex items-center justify-between">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-800 transition"
            >
              <span>←</span> Back to articles
            </Link>

            <span className="hidden sm:block text-xs font-semibold uppercase tracking-widest text-slate-400">
              Access Finmart Journal
            </span>
          </div>

          <div className="mt-12 max-w-4xl">

            {/* Category */}
            <div className="flex items-center gap-3">
              <LucideNewspaper color="blue" size={24} />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                Financial Insights
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-6 text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            {/* Description */}
            {post.description && (
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                {post.description}
              </p>
            )}

            {/* Author details */}
            <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-7">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-800">
                <LucideUserRoundPen color="blue" size={18} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  Access Finmart Editorial Team
                </p>
                <time className="mt-1 block text-xs text-slate-500">
                  {formatDate(post.date)}
                </time>
              </div>

              <div className="ml-auto hidden sm:block">
                <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-800">
                  Financial Guides
                </span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      {post.image && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="relative mt-0 overflow-hidden rounded-xl sm:rounded-2xl border border-slate-100 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              className="w-full max-h-[560px] object-cover"
            />
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-14 lg:gap-20">

          {/* Main Article */}
          <article className="min-w-0">

            <div className="
              prose prose-lg max-w-none
              prose-headings:font-bold
              prose-headings:tracking-tight
              prose-headings:text-slate-950
              prose-h2:mt-14
              prose-h2:mb-6
              prose-h2:text-2xl
              prose-h3:mt-10
              prose-h3:text-xl
              prose-p:my-6
              prose-p:leading-[1.9]
              prose-p:text-slate-700
              prose-a:font-semibold
              prose-a:text-blue-700
              prose-a:decoration-blue-200
              hover:prose-a:decoration-blue-700
              prose-strong:text-slate-950
              prose-li:my-2
              prose-li:leading-8
              prose-li:text-slate-700
              prose-ul:my-7
              prose-ol:my-7
              prose-blockquote:border-l-4
              prose-blockquote:border-blue-700
              prose-blockquote:bg-blue-50
              prose-blockquote:px-6
              prose-blockquote:py-3
              prose-blockquote:rounded-r-xl
              prose-blockquote:text-slate-700
              prose-hr:my-12
              prose-hr:border-slate-200
              prose-img:rounded-xl
              prose-img:shadow-sm
              prose-th:bg-blue-50
              prose-th:text-slate-900
              prose-td:border-slate-200
              prose-table:overflow-hidden
              prose-table:rounded-lg
              prose-code:text-blue-800
            ">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ pre: Block }}>
                {post.content}
              </ReactMarkdown>
            </div>

            {/* Author Card */}
            <div className="mt-16 border-y border-slate-200 py-8">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-950 text-white">
                  <LucideUserRoundPen size={24} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-700">
                    About the author
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-slate-950">
                    Access Finmart Editorial Team
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Sharing financial knowledge, practical insights,
                    and helpful information to support better
                    financial decisions.
                  </p>
                </div>
              </div>
            </div>

          </article>

          {/* Sidebar */}
          <aside className="space-y-6">

            <div className="sticky top-10 space-y-6">

              {/* About Access Finmart */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  About us
                </span>

                <h3 className="mt-3 text-xl font-bold text-slate-950">
                  Access Finmart
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Your partner in exploring financial solutions
                  and making informed financial choices.
                </p>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-950"
                >
                  Talk to our team →
                </Link>
              </div>

              {/* Blog navigation */}
              <div className="rounded-2xl border border-slate-200 p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Keep exploring
                </span>

                <h3 className="mt-3 text-lg font-bold text-slate-950">
                  More financial insights await.
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Discover more articles, guides and financial tips.
                </p>

                <Link
                  href="/blog"
                  className="mt-5 flex w-full items-center justify-center rounded-lg bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                >
                  Explore all articles →
                </Link>
              </div>

              <div className="px-2 text-xs leading-relaxed text-slate-400">
                Access Finmart Journal · Financial knowledge for
                a better tomorrow.
              </div>

            </div>
          </aside>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">

          <div className="relative overflow-hidden rounded-2xl bg-blue-950 px-7 py-12 sm:px-12 lg:py-14">

            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-700/30 blur-3xl" />

            <div className="relative max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
                Your financial journey
              </span>

              <h2 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                Have questions about your financial options?
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">
                Get in touch with Access Finmart and let our team
                help you explore solutions suited to your needs.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-blue-950 transition hover:bg-blue-100"
                >
                  Contact us →
                </Link>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  More articles
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>
    </main>
  );
}
