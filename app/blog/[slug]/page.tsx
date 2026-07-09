import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import { ArrowLeft } from 'lucide-react';
import { BlogCard } from '@/components/BlogCard';
import { JsonLd } from '@/components/JsonLd';
import { getPostBySlug, getPostSlugs } from '@/lib/sanity';
import { blogSchema } from '@/lib/seo';
import { siteUrl } from '@/lib/sample-content';

type BlogArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`
    },
    openGraph: {
      type: 'article',
      url: `${siteUrl}/blog/${post.slug}`,
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: [
        {
          url: post.image,
          alt: post.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: [post.image]
    }
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const date = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${post.date}T12:00:00`));

  return (
    <article className="section-padding">
      <JsonLd data={blogSchema([post])} />
      <div className="container-page">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-secondary">
          <ArrowLeft size={18} aria-hidden />
          Back to Blog
        </Link>

        <header className="mt-10 max-w-4xl">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag, index) => (
              <span key={`${post.slug}-${tag}-${index}`} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-primary">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-5 font-heading text-5xl font-extrabold leading-tight tracking-tight text-primary sm:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 text-xl leading-8 text-ink/72">{post.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-ink/60">
            <span>{post.author}</span>
            <span aria-hidden>•</span>
            <time dateTime={post.date}>{date}</time>
            <span aria-hidden>•</span>
            <span>{post.readingTime}</span>
          </div>
        </header>

        <div className="relative mt-10 aspect-[16/8] w-full overflow-hidden rounded-[8px] bg-primary/5 shadow-soft">
          <Image src={post.image} alt="" fill sizes="100vw" className="object-cover" priority />
        </div>

        <div className="prose prose-lg mt-12 max-w-3xl prose-headings:font-heading prose-headings:text-primary prose-p:leading-8 prose-a:text-secondary prose-strong:text-primary">
          {post.body?.length ? (
            <PortableText value={post.body} />
          ) : (
            <p>{post.excerpt}</p>
          )}
        </div>

        {post.relatedArticles?.length ? (
          <section className="mt-20 border-t border-primary/10 pt-12" aria-labelledby="related-articles">
            <h2 id="related-articles" className="font-heading text-3xl font-bold tracking-tight text-primary">
              Related Articles
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {post.relatedArticles.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
