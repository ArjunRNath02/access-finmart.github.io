
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllPosts, formatDate } from "@/libs/blog";
import { images } from "@/constants/images";
import { LucideBrain, LucideStar, LucideTelescope } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Access Finmart",
  description:
    "Explore loan guides, financial tips and insights from Access Finmart.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const featuredPost = posts[0];
  const latestPosts = posts.slice(1);

  return (
    <main className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-blue-950">

        {/* Office Background */}
        <div className="absolute inset-0 -z-10">
          <Image
            src={images.banner}
            alt="Access Finmart Office"
            fill
            priority
            sizes="100vw"
            className="
              object-cover object-center opacity-90
              [mask-image:linear-gradient(to_right,transparent_0%,black_45%,black_100%)]
              [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_45%,black_100%)]
            "
          />

          {/* Additional contrast for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/95 to-blue-950/10" />

          {/* Mobile overlay */}
          <div className="absolute inset-0 bg-blue-950/20 sm:bg-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-24 sm:py-28 lg:py-32">

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-3">
              <LucideBrain color="yellow" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
                The Access Finmart Journal
              </span>
            </div>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Financial knowledge for a{" "}
              <span className="text-yellow-300">
                better tomorrow.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
              Explore expert insights, practical loan guides, and
              financial tips to help you make informed decisions
              about your financial future.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#latest-articles"
                className="inline-flex items-center gap-3 rounded-lg bg-yellow-400 px-6 py-3.5 text-sm font-bold text-blue-950 transition hover:bg-yellow-300"
              >
                Explore articles
                <span>↓</span>
              </a>

              <span className="text-sm text-blue-200">
                Insights for smarter financial decisions
              </span>
            </div>

          </div>
        </div>

        {/* Decorative bottom transition */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-yellow-400 via-blue-500 to-transparent" />
      </section>

      {/* Blog Content */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-20">

        {posts.length === 0 ? (

          /* Empty State */
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-800">
              <span className="text-3xl">✦</span>
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-950">
              Fresh insights are on their way.
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
              We&apos;re working on useful financial guides and
              insights to help you make better financial decisions.
              Check back soon!
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Back to home →
            </Link>
          </div>

        ) : (

          <>
            {/* Featured Article */}
            <section className="mb-20">

              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">

                <div>
                  <div className="flex items-center gap-3">
                    <LucideStar color="blue" size={24} />
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                      Handpicked for you
                    </p>
                  </div>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    Featured article
                  </h2>
                </div>

                <span className="text-sm text-slate-500">
                  Our latest highlight
                </span>

              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="
                  group grid overflow-hidden rounded-2xl
                  border border-slate-200 bg-white
                  shadow-sm transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl
                  lg:grid-cols-2
                "
              >

                {/* Featured Image */}
                <div className="relative min-h-[260px] overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100 sm:min-h-[360px] lg:min-h-[440px]">

                  {featuredPost.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="
                        absolute inset-0 h-full w-full object-cover
                        transition-transform duration-700
                        group-hover:scale-105
                      "
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl text-blue-800">✦</span>
                    </div>
                  )}

                  <div className="absolute left-5 top-5">
                    <span className="rounded-md bg-blue-950/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      Featured
                    </span>
                  </div>

                </div>

                {/* Featured Information */}
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">

                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
                    Access Finmart Insights
                  </div>

                  <time className="mt-5 text-sm text-slate-500">
                    {formatDate(featuredPost.date)}
                  </time>

                  <h3 className="
                    mt-4 text-2xl font-bold leading-tight
                    tracking-tight text-slate-950
                    transition-colors group-hover:text-blue-800
                    sm:text-3xl lg:text-4xl
                  ">
                    {featuredPost.title}
                  </h3>

                  {featuredPost.description && (
                    <p className="mt-5 line-clamp-4 text-sm leading-7 text-slate-600 sm:text-base">
                      {featuredPost.description}
                    </p>
                  )}

                  <div className="mt-9 flex items-center justify-between border-t border-slate-100 pt-6">

                    <span className="text-sm font-bold text-blue-800">
                      Read full article
                    </span>

                    <span className="
                      flex h-10 w-10 items-center justify-center
                      rounded-full bg-blue-50 text-blue-800
                      transition-all duration-300
                      group-hover:bg-blue-950 group-hover:text-white
                    ">
                      →
                    </span>

                  </div>
                </div>

              </Link>
            </section>

            {/* Latest Articles */}
            {latestPosts.length > 0 && (
              <section id="latest-articles" className="scroll-mt-8">

                <div className="mb-9 flex flex-wrap items-end justify-between gap-4">

                  <div>
                    <div className="flex items-center gap-3">
                      <LucideTelescope color="blue" size={24} />
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">
                        Explore and discover
                      </p>
                    </div>

                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      Latest insights
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                      Knowledge and guidance for your financial journey.
                    </p>
                  </div>

                  <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600">
                    {posts.length} articles
                  </span>

                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

                  {latestPosts.map((post) => (

                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="
                        group flex flex-col overflow-hidden
                        rounded-2xl border border-slate-200
                        bg-white shadow-sm
                        transition-all duration-300
                        hover:-translate-y-1 hover:shadow-xl
                      "
                    >

                      {/* Card Image */}
                      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-slate-100">

                        {post.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                            className="
                              h-full w-full object-cover
                              transition-transform duration-700
                              group-hover:scale-105
                            "
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <span className="text-5xl text-blue-800">✦</span>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                      </div>

                      {/* Card Content */}
                      <div className="flex flex-1 flex-col p-6">

                        <time className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          {formatDate(post.date)}
                        </time>

                        <h3 className="
                          mt-4 text-xl font-bold leading-snug
                          text-slate-950 transition-colors
                          group-hover:text-blue-800
                        ">
                          {post.title}
                        </h3>

                        {post.description && (
                          <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                            {post.description}
                          </p>
                        )}

                        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-5">

                          <span className="text-sm font-bold text-blue-800">
                            Read more
                          </span>

                          <span className="
                            text-lg text-blue-700
                            transition-transform duration-300
                            group-hover:translate-x-1
                          ">
                            →
                          </span>

                        </div>

                      </div>
                    </Link>

                  ))}

                </div>
              </section>
            )}

          </>
        )}
      </section>

      {/* Contact CTA */}
      <section className="px-4 sm:px-6 pb-16 lg:pb-20">

        <div className="
          relative isolate mx-auto max-w-7xl
          overflow-hidden rounded-2xl bg-blue-950
          px-7 py-14 text-center sm:px-12 sm:py-16
        ">

          {/* Decorative elements */}
          <div className="absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 -z-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-100">
                We&apos;re here to help
              </span>
            </div>

            <h2 className="mt-6 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              Your financial journey deserves the right guidance.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
              Have questions about your loan options? Connect with
              Access Finmart and explore financial solutions
              that suit your requirements.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <Link
                href="/contact"
                className="
                  inline-flex items-center gap-3 rounded-lg
                  bg-yellow-400 px-7 py-3.5
                  text-sm font-bold text-blue-950
                  transition hover:bg-yellow-300
                "
              >
                Get in touch <span>→</span>
              </Link>

              <Link
                href="/"
                className="
                  inline-flex items-center gap-3 rounded-lg
                  border border-white/30 px-7 py-3.5
                  text-sm font-semibold text-white
                  transition hover:bg-white/10
                "
              >
                Visit homepage
              </Link>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
