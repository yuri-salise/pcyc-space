import React from 'react';
import { EventGrid } from '@/components/domain/events/event-grid';
import { EventsFaq } from '@/components/events/events-faq';
import { getCachedPublishedEvents } from '@/lib/db/queries/cached';
import { WarningCircle, Clock, CalendarCheck, Sparkle, MapPin, Compass, BookOpen } from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { PageHero } from '@/components/layout/page-hero';

export const metadata = {
  title: 'PCYC Events & Youth Gatherings',
  description:
    'Discover upcoming nationwide camps, regional study weekends, and local ecclesia youth circles across the Philippines.',
};

export default async function EventsPage() {
  const events = await getCachedPublishedEvents();

  return (
    <div className="flex flex-col w-full overflow-hidden">


      <PageHero
        tone="forest"
        eyebrow="Youth camps and study gatherings"
        title="Gather with"
        accent="the Brotherhood."
        description="Discover upcoming nationwide camps, regional study weekends, and local ecclesia youth circles across Luzon, Visayas, and Mindanao."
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
