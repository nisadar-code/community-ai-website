import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/lib/types';

export function BlogCard({ post }: { post: BlogPost }) {
  const date = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${post.date}T12:00:00`));

  return (
    <article className="premium-card overflow-hidden p-0">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[8px] bg-primary/5">
        <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag, index) => (
            <span key={`${post.slug}-${tag}-${index}`} className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-primary">
              {tag}
            </span>
          ))}
        </div>
        <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-primary">
          <Link href={`/blog/${post.slug}`} className="rounded-md hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-base leading-7 text-ink/70">{post.excerpt}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/60">
          <span>{post.author}</span>
          <span aria-hidden>•</span>
          <time dateTime={post.date}>{date}</time>
          <span aria-hidden>•</span>
          <span>{post.readingTime}</span>
        </div>
        <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm font-bold text-primary hover:text-secondary">
          Read article
        </Link>
      </div>
    </article>
  );
}
