import type { Metadata } from 'next';
import { CheckCircle2 } from 'lucide-react';
import { getSiteContent } from '@/lib/sanity';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Community AI, a nonprofit dedicated to practical AI education, applied research, and community partnerships.',
  alternates: { canonical: '/about' }
};

export default async function AboutPage() {
  const { about } = await getSiteContent();

  return (
    <div className="section-padding">
      <div className="container-page">
        <div className="max-w-4xl">
          <p className="eyebrow">About</p>
          <h1 className="mt-5 font-heading text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
            Welcome to Community AI
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-8 text-ink/75">
            {about.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <section className="mt-16 grid gap-5 lg:grid-cols-2">
          <div className="premium-card">
            <h2 className="font-heading text-3xl font-bold text-primary">Our Mission</h2>
            <p className="mt-5 text-lg leading-8 text-ink/72">{about.mission}</p>
          </div>
          <div className="premium-card">
            <h2 className="font-heading text-3xl font-bold text-primary">Our Vision</h2>
            <p className="mt-5 text-lg leading-8 text-ink/72">{about.vision}</p>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="font-heading text-4xl font-bold tracking-tight text-primary">What We Do</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {about.whatWeDo.map((item) => (
              <article key={item.title} className="premium-card">
                <h3 className="font-heading text-xl font-bold text-primary">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-ink/70">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-heading text-4xl font-bold tracking-tight text-primary">Our Values</h2>
            <div className="mt-7 grid gap-3">
              {about.values.map((value) => (
                <div key={value} className="flex gap-3 text-base font-medium text-ink/75">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-success" size={20} aria-hidden />
                  {value}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-heading text-4xl font-bold tracking-tight text-primary">Who We Serve</h2>
            <div className="mt-7 grid gap-3">
              {about.audiences.map((audience) => (
                <div key={audience} className="rounded-[8px] border border-primary/10 bg-white px-4 py-3 text-base font-medium text-ink/75">
                  {audience}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 rounded-[8px] bg-white p-8 shadow-soft sm:p-10">
          <h2 className="font-heading text-4xl font-bold tracking-tight text-primary">Join Our Community</h2>
          <div className="mt-6 space-y-5 text-lg leading-8 text-ink/75">
            {about.join.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
