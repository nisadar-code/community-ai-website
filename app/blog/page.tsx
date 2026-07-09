import type { Metadata } from 'next';
import { BlogCard } from '@/components/BlogCard';
import { JsonLd } from '@/components/JsonLd';
import { getSiteContent } from '@/lib/sanity';
import { blogSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Community AI insights, tutorials, research, and practical guidance for using artificial intelligence.',
  alternates: { canonical: '/blog' }
};

export default async function BlogPage() {
  const { blogPage, posts } = await getSiteContent();

  return (
    <div className="section-padding">
      <JsonLd data={blogSchema(posts)} />
      <div className="container-page">
        <div className="max-w-4xl">
          <p className="eyebrow">Blog</p>
          <h1 className="mt-5 font-heading text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
            {blogPage.heading}
          </h1>
          <p className="mt-7 text-lg leading-8 text-ink/72 sm:text-xl">{blogPage.introduction}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3" aria-label="Blog categories">
          {blogPage.categories.map((category) => (
            <span key={category} className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-bold text-primary">
              {category}
            </span>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={`${post.title}-${post.date}`} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
