import type { BlogPost, EventItem } from './types';
import { siteUrl } from './sample-content';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'NonprofitOrganization',
  name: 'Community AI',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  email: 'info@communityai.com',
  sameAs: ['https://www.linkedin.com/company/community-ai', 'https://twitter.com/communityai']
};

export function eventSchema(events: EventItem[]) {
  return events.map((event) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.date,
    eventAttendanceMode: 'https://schema.org/MixedEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: event.location
    },
    image: [event.image],
    description: event.description,
    organizer: {
      '@type': 'Organization',
      name: 'Community AI',
      url: siteUrl
    }
  }));
}

export function blogSchema(posts: BlogPost[]) {
  return posts.map((post) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${siteUrl}/blog/${post.slug}`,
    image: post.image,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: post.author
    },
    publisher: {
      '@type': 'Organization',
      name: 'Community AI',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`
      }
    },
    description: post.seoDescription
  }));
}
