import Link from 'next/link';
import { Mail, MessageCircle, Network } from 'lucide-react';
import type { NavItem, SiteContent } from '@/lib/types';
import { Logo } from './Logo';

export function Footer({
  navigation,
  footer,
  contact
}: {
  navigation: NavItem[];
  footer: SiteContent['footer'];
  contact: SiteContent['contact'];
}) {
  return (
    <footer className="border-t border-primary/10 bg-white">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div className="space-y-5">
          <Logo compact />
          <p className="max-w-md text-base leading-7 text-ink/70">{footer.tagline}</p>
          <div className="flex gap-3">
            <a
              href="https://www.linkedin.com/company/community-ai"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary hover:bg-canvas"
              aria-label="Community AI on LinkedIn"
            >
              <Network size={18} aria-hidden />
            </a>
            <a
              href="https://twitter.com/communityai"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary hover:bg-canvas"
              aria-label="Community AI on X"
            >
              <MessageCircle size={18} aria-hidden />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary hover:bg-canvas"
              aria-label="Email Community AI"
            >
              <Mail size={18} aria-hidden />
            </a>
          </div>
        </div>
        <div>
          <h2 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-primary">
            Navigation
          </h2>
          <div className="mt-5 grid gap-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md py-2 text-sm font-medium text-ink/70 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <form className="rounded-[8px] bg-canvas p-5" aria-label="Newsletter signup">
          <h2 className="font-heading text-lg font-bold text-primary">{footer.newsletterHeading}</h2>
          <p className="mt-2 text-sm leading-6 text-ink/70">{footer.newsletterText}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Email address"
              className="min-h-12 flex-1 rounded-full border border-primary/15 bg-white px-4 text-sm"
            />
            <button type="submit" className="button-primary whitespace-nowrap">
              Sign up
            </button>
          </div>
        </form>
      </div>
      <div className="border-t border-primary/10 py-5">
        <div className="container-page text-sm text-ink/60">
          Copyright {new Date().getFullYear()} Community AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
