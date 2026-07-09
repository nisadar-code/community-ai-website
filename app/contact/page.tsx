import type { Metadata } from 'next';
import { Mail, Mic2, Sparkles, Users } from 'lucide-react';
import { getSiteContent } from '@/lib/sanity';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Community AI for workshops, partnerships, research projects, volunteer inquiries, and speaking requests.',
  alternates: { canonical: '/contact' }
};

export default async function ContactPage() {
  const { contact } = await getSiteContent();
  const inquiryTypes = [
    { label: contact.partnership, icon: Users },
    { label: contact.volunteer, icon: Sparkles },
    { label: contact.speaking, icon: Mic2 }
  ];

  return (
    <div className="section-padding">
      <div className="container-page">
        <div className="max-w-4xl">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-5 font-heading text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
            We&apos;d Love to Hear From You
          </h1>
          <p className="mt-7 text-lg leading-8 text-ink/72 sm:text-xl">
            Whether you&apos;re interested in attending a workshop, partnering on a research project, hosting an event, or learning more about Community AI, we&apos;d be happy to connect.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-5">
            <a href={`mailto:${contact.email}`} className="premium-card flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/12 text-primary">
                <Mail size={22} aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold uppercase tracking-[0.14em] text-secondary">
                  Email
                </span>
                <span className="mt-1 block text-lg font-bold text-primary">{contact.email}</span>
              </span>
            </a>
            {inquiryTypes.map(({ label, icon: Icon }) => (
              <div key={label} className="premium-card flex items-center gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-success/12 text-primary">
                  <Icon size={22} aria-hidden />
                </span>
                <span className="text-lg font-bold text-primary">{label}</span>
              </div>
            ))}
          </aside>

          <form className="rounded-[8px] border border-primary/10 bg-white p-6 shadow-soft sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-bold text-primary">
                  Name
                </label>
                <input id="name" name="name" className="mt-2 min-h-12 w-full rounded-[8px] border border-primary/15 px-4" autoComplete="name" />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-bold text-primary">
                  Email
                </label>
                <input id="email" name="email" type="email" className="mt-2 min-h-12 w-full rounded-[8px] border border-primary/15 px-4" autoComplete="email" />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="interest" className="text-sm font-bold text-primary">
                Inquiry type
              </label>
              <select id="interest" name="interest" className="mt-2 min-h-12 w-full rounded-[8px] border border-primary/15 bg-white px-4">
                <option>Workshop inquiry</option>
                <option>{contact.partnership}</option>
                <option>{contact.volunteer}</option>
                <option>{contact.speaking}</option>
              </select>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="text-sm font-bold text-primary">
                Message
              </label>
              <textarea id="message" name="message" rows={6} className="mt-2 w-full rounded-[8px] border border-primary/15 px-4 py-3" />
            </div>
            <button type="submit" className="button-primary mt-6 w-full sm:w-auto">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
