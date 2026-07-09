import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import type { EventItem } from '@/lib/types';

export function EventCard({ event }: { event: EventItem }) {
  const date = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${event.date}T12:00:00`));

  return (
    <article className="premium-card overflow-hidden p-0">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-[8px] bg-primary/5">
        <Image src={event.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
      </div>
      <div className="p-6">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-primary">{event.title}</h2>
        <div className="mt-4 grid gap-2 text-sm text-ink/65">
          <span className="flex items-center gap-2">
            <Calendar size={16} aria-hidden className="text-secondary" />
            {date}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={16} aria-hidden className="text-secondary" />
            {event.location}
          </span>
        </div>
        <p className="mt-4 min-h-20 text-base leading-7 text-ink/70">{event.description}</p>
        <Link href={event.registrationUrl} className="button-secondary mt-6 w-full">
          Register
        </Link>
      </div>
    </article>
  );
}
