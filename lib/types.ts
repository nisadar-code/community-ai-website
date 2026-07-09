import type { PortableTextBlock } from '@portabletext/types';

export type NavItem = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  description: string;
};

export type EventItem = {
  title: string;
  image: string;
  date: string;
  location: string;
  description: string;
  registrationUrl: string;
};

export type BlogPost = {
  title: string;
  slug: string;
  image: string;
  author: string;
  date: string;
  readingTime: string;
  tags: string[];
  excerpt: string;
  body?: PortableTextBlock[];
  seoTitle: string;
  seoDescription: string;
  relatedArticles?: BlogPost[];
};

export type SiteContent = {
  navigation: NavItem[];
  footer: {
    tagline: string;
    newsletterHeading: string;
    newsletterText: string;
  };
  contact: {
    email: string;
    partnership: string;
    volunteer: string;
    speaking: string;
  };
  home: {
    headline: string;
    subheading: string;
    cta: string;
    features: Feature[];
  };
  about: {
    intro: string[];
    mission: string;
    vision: string;
    whatWeDo: Feature[];
    values: string[];
    audiences: string[];
    join: string[];
  };
  eventsPage: {
    heading: string;
    introduction: string;
  };
  blogPage: {
    heading: string;
    introduction: string;
    categories: string[];
  };
  events: EventItem[];
  posts: BlogPost[];
};
