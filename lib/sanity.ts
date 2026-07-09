import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { sampleContent } from './sample-content';
import type { BlogPost, SiteContent } from './types';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-07-08';

export const sanityEnabled = Boolean(projectId && !projectId.includes('replace-with'));

export const client = createClient({
  projectId: projectId || 'placeholder',
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published'
});

const builder = createImageUrlBuilder(client);

export function urlForImage(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source).auto('format').fit('max');
}

const siteQuery = `{
  "navigation": *[_type == "navigation"][0].items[]{label, href},
  "footer": *[_type == "footer"][0]{tagline, newsletterHeading, newsletterText},
  "contact": *[_type == "contactInfo"][0]{email, partnership, volunteer, speaking},
  "home": *[_type == "homePage"][0]{headline, subheading, cta, features[]{title, description}},
  "about": *[_type == "aboutPage"][0]{intro, mission, vision, whatWeDo[]{title, description}, values, audiences, join},
  "eventsPage": *[_type == "eventsPage"][0]{heading, introduction},
  "blogPage": *[_type == "blogPage"][0]{heading, introduction, categories},
  "events": *[_type == "event"] | order(date asc){
    title,
    "image": coalesce(image.asset->url, imageUrl),
    date,
    location,
    description,
    registrationUrl
  },
  "posts": *[_type == "post" && defined(slug.current)] | order(date desc){
    title,
    "slug": slug.current,
    "image": coalesce(featuredImage.asset->url, imageUrl),
    author,
    date,
    readingTime,
    tags,
    excerpt,
    body,
    seoTitle,
    seoDescription
  }
}`;

const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  "image": coalesce(featuredImage.asset->url, imageUrl),
  author,
  date,
  readingTime,
  tags,
  excerpt,
  body,
  seoTitle,
  seoDescription,
  "relatedArticles": relatedArticles[]->{
    title,
    "slug": slug.current,
    "image": coalesce(featuredImage.asset->url, imageUrl),
    author,
    date,
    readingTime,
    tags,
    excerpt,
    seoTitle,
    seoDescription
  }
}`;

const postSlugsQuery = `*[_type == "post" && defined(slug.current)]{"slug": slug.current}`;

function mergeWithFallback(content?: Partial<SiteContent> | null): SiteContent {
  return {
    navigation: content?.navigation?.length ? content.navigation : sampleContent.navigation,
    footer: content?.footer || sampleContent.footer,
    contact: content?.contact || sampleContent.contact,
    home: content?.home || sampleContent.home,
    about: content?.about || sampleContent.about,
    eventsPage: content?.eventsPage || sampleContent.eventsPage,
    blogPage: content?.blogPage || sampleContent.blogPage,
    events: content?.events?.length ? content.events : sampleContent.events,
    posts: content?.posts?.length ? content.posts : sampleContent.posts
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  if (!sanityEnabled) {
    return sampleContent;
  }

  try {
    const data = await client.fetch<Partial<SiteContent>>(siteQuery, {}, { next: { revalidate: 60 } });
    return mergeWithFallback(data);
  } catch {
    return sampleContent;
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const fallback = sampleContent.posts.find((post) => post.slug === slug) || null;

  if (!sanityEnabled) {
    return fallback;
  }

  try {
    const post = await client.fetch<BlogPost | null>(
      postBySlugQuery,
      { slug },
      { next: { revalidate: 60 } }
    );
    return post || fallback;
  } catch {
    return fallback;
  }
}

export async function getPostSlugs(): Promise<string[]> {
  if (!sanityEnabled) {
    return sampleContent.posts.map((post) => post.slug);
  }

  try {
    const posts = await client.fetch<Array<{ slug: string }>>(postSlugsQuery, {}, { next: { revalidate: 60 } });
    return posts.length ? posts.map((post) => post.slug) : sampleContent.posts.map((post) => post.slug);
  } catch {
    return sampleContent.posts.map((post) => post.slug);
  }
}
