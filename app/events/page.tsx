import React from 'react';
import Link from 'next/link';
import { formatEventSchedule } from '@/lib/utils';
import { EventGrid } from '@/components/domain/events/event-grid';
import { EventsFaq } from '@/components/events/events-faq';
import { getCachedPublishedEvents } from '@/lib/db/queries/cached';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { PageHero } from '@/components/layout/page-hero';

export const metadata = {
  title: 'PCYC Events & Youth Gatherings',
  description:
    'Discover upcoming nationwide camps, regional study weekends, and local ecclesia youth circles across the Philippines.',
};

export default async function EventsPage() {
  const events = await getCachedPublishedEvents();
  const now = new Date();
  const next = events.find((event) => event.status !== 'CANCELLED' && new Date(event.endDate) >= now);

  return (
    <div className="flex flex-col w-full overflow-hidden">


      <PageHero
        tone="forest"
        eyebrow="Youth camps and study gatherings"
        title="Gather with"
        accent="the Brotherhood."
        description="Discover upcoming nationwide camps, regional study weekends, and local ecclesia youth circles across Luzon, Visayas, and Mindanao."
        aside={
          next ? (
            <Link
              href={`/events/${next.slug}`}
              className="block rounded-[2rem] border border-white/15 bg-white/[0.06] p-8 sm:p-10 space-y-3 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span className="block text-sm font-semibold text-[#e0a861]">Next gathering</span>
              <span className="block font-serif text-3xl font-semibold leading-tight text-[#fefcf1]">{next.title}</span>
              <span className="block text-[#f8f4e3]/85">{formatEventSchedule(next.startDate, next.endDate)}</span>
              <span className="block text-[#f8f4e3]/85">{next.location}</span>
              <span className="inline-flex items-center gap-2 pt-2 font-semibold text-[#e0a861]">
                View details <ArrowRight weight="bold" className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ) : undefined
        }
      />

      {/* Event Grid Section */}
      <section className="py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <EventGrid
              events={events}
              emptyTitle="No Scheduled Events"
              emptyDescription="The youth committee is finalizing the schedule for the next series of camps and study weekends. Stay tuned!"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* Events FAQ Section */}
      <section className="py-28 bg-[#f8f4e3] dark:bg-[#1b2117] border-t border-[#e6dfcb] dark:border-[#323d2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EventsFaq />
        </div>
      </section>
    </div>
  );
}
