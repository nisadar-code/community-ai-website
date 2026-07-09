import { getSiteContent } from '@/lib/sanity';
import { siteUrl } from '@/lib/sample-content';

export const dynamic = 'force-static';

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const { posts } = await getSiteContent();
  const items = posts
    .map(
      (post) => `<item>
  <title>${escapeXml(post.title)}</title>
  <link>${siteUrl}/blog/${post.slug}</link>
  <guid>${siteUrl}/blog/${post.slug}</guid>
  <pubDate>${new Date(`${post.date}T12:00:00`).toUTCString()}</pubDate>
  <description>${escapeXml(post.excerpt)}</description>
</item>`
    )
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>Community AI Blog</title>
  <link>${siteUrl}/blog</link>
  <description>Insights, tutorials, research, and practical guidance from Community AI.</description>
  ${items}
</channel>
</rss>`,
    {
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8'
      }
    }
  );
}
