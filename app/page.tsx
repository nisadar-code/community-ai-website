import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Lightbulb, Microscope } from 'lucide-react';
import { getSiteContent } from '@/lib/sanity';

const icons = [BookOpen, Microscope, Lightbulb];

export default async function HomePage() {
  const { home } = await getSiteContent();

  return (
    <>
      <section className="overflow-hidden">
        <div className="container-page grid min-h-[calc(100vh-5rem)] items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="animate-rise">
            <p className="eyebrow">Community AI</p>
            <h1 className="mt-5 max-w-4xl font-heading text-5xl font-extrabold leading-[1.03] tracking-tight text-primary sm:text-6xl lg:text-7xl">
              {home.headline}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/72 sm:text-xl">{home.subheading}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/events" className="button-primary">
                Explore Events
                <ArrowRight className="ml-2" size={18} aria-hidden />
              </Link>
              <Link href="/blog" className="button-secondary">
                Read Our Blog
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px] animate-rise [animation-delay:120ms]">
            <div className="absolute inset-8 rounded-full bg-accent/10 blur-3xl" aria-hidden />
            <div className="relative rounded-[8px] border border-primary/10 bg-white p-8 shadow-soft">
              <Image
                src="/logo.png"
                alt="Community AI logo"
                width={700}
                height={700}
                priority
                className="mx-auto h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid gap-5 md:grid-cols-3">
            {home.features.map((feature, index) => {
              const Icon = icons[index] || Lightbulb;
              return (
                <article key={feature.title} className="premium-card">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/12 text-primary">
                    <Icon size={22} aria-hidden />
                  </div>
                  <h2 className="mt-8 font-heading text-2xl font-bold text-primary">{feature.title}</h2>
                  <p className="mt-4 text-base leading-7 text-ink/70">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-page">
          <div className="rounded-[8px] bg-primary px-6 py-12 text-white shadow-soft sm:px-10 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <h2 className="max-w-4xl font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                {home.cta}
              </h2>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-primary transition hover:bg-canvas">
                Join Our Community
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
