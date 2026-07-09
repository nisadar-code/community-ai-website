import type { Metadata } from 'next';
import { EventCard } from '@/components/EventCard';
import { JsonLd } from '@/components/JsonLd';
import { getSiteContent } from '@/lib/sanity';
import { eventSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Educational Community AI events and workshops for practical AI skills, responsible AI, job seekers, and small businesses.',
  alternates: { canonical: '/events' }
};

export default async function EventsPage() {
  const { eventsPage, events } = await getSiteContent();

  return (
    <div className="section-padding">
      <JsonLd data={eventSchema(events)} />
      <div className="container-page">
        <div className="max-w-4xl">
          <p className="eyebrow">Events</p>
          <h1 className="mt-5 font-heading text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
            {eventsPage.heading}
          </h1>
          <p className="mt-7 text-lg leading-8 text-ink/72 sm:text-xl">{eventsPage.introduction}</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={`${event.title}-${event.date}`} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
}
