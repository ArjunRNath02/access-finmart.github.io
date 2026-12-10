import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/libs/blog";

export const metadata: Metadata = {
  title: "Blog | Access Finmart",
  description: "Loan guides, finance tips and news from Access Finmart.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900">Blog</h1>
      <p className="mt-2 text-gray-600">
        Loan guides, finance tips and news from Access Finmart.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-gray-500">No posts yet. Please check back soon.</p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
            >
              {post.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.image}
                  alt=""
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
              )}
              <div className="flex flex-1 flex-col p-5">
                <time className="text-xs text-gray-500">{formatDate(post.date)}</time>
                <h2 className="mt-1 text-lg font-bold text-gray-900 group-hover:text-blue-700">
                  {post.title}
                </h2>
                {post.description && (
                  <p className="mt-2 line-clamp-3 text-sm text-gray-600">
                    {post.description}
                  </p>
                )}
                <span className="mt-auto pt-4 text-sm font-medium text-blue-700">
                  Read more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
