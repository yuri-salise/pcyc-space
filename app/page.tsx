import React from 'react';
import Link from 'next/link';
import {
  Calendar,
  Tote,
  ArrowRight,
  BookOpen,
  Users,
  Sparkle,
  WarningCircle,
  Info,
  Clock,
  Heart,
  HandsClapping,
  Quotes,
} from '@phosphor-icons/react/dist/ssr';
import { Button, buttonClass } from '@/components/ui/button';
import { EventGrid } from '@/components/domain/events/event-grid';
import { ProductGrid } from '@/components/domain/merch/product-grid';
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui/scroll-reveal';
import { InteractiveCard } from '@/components/ui/interactive-card';
import { HeroEmblemShowcase } from '@/components/home/hero-emblem-showcase';
import { VerseRibbon } from '@/components/home/verse-ribbon';
import {
  getCachedPublishedEvents,
  getCachedAvailableProducts,
  getCachedEcclesiaCount,
  getCachedYouthAndFriendsCount,
} from '@/lib/db/queries/cached';

import { PageHero } from '@/components/layout/page-hero';
import { ScriptureRotator } from '@/components/ui/scripture-rotator';
import { AnimatedCounter } from '@/components/ui/animated-counter';

export const metadata = {
  title: 'PCYC Space — Philippine Christadelphian Youth Circle',
  description:
    'Official website for the Philippine Christadelphian Youth Circle. Connecting youth across Luzon, Visayas, and Mindanao for Bible camps, fellowship, and faith-driven merchandise.',
};

export default async function HomePage() {
  const [allEvents, allProducts, ecclesiaCount, youthCount] = await Promise.all([
    getCachedPublishedEvents(),
    getCachedAvailableProducts(),
    getCachedEcclesiaCount(),
    getCachedYouthAndFriendsCount(),
  ]);

  const featuredEvents = allEvents.slice(0, 3);
  const featuredProducts = allProducts.slice(0, 4);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <PageHero
        eyebrow="Philippine Christadelphian Youth Circle"
        title="United in Faith."
        accent="Growing in Christ."
        description="The digital home of the Philippine Christadelphian Youth Circle. Connecting brothers, sisters, and friends across nationwide ecclesias for Bible camps, fellowship, and faith."
        actions={
          <>
            <Link href="/events" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
              <Calendar weight="bold" className="h-5 w-5" />
              Explore Youth Camps
            </Link>
            <Link href="/about" className={buttonClass({ variant: 'outline', size: 'lg' })}>
              About Our Faith
            </Link>
          </>
        }
        aside={<HeroEmblemShowcase />}
      />

      <VerseRibbon />

            {/* STATS SECTION (Glassmorphic Animated Counter Numbers) */}
      <section className="bg-[#2c3324] text-[#fefcf1] py-14 border-b border-[#3d4632] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#3d4632]">
            <StaggerItem className="pt-8 md:pt-0 group">
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="h-10 w-10 rounded-full bg-[#e0a861]/15 text-[#e0a861] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <HandsClapping weight="duotone" className="h-5 w-5" />
                </div>
                <div className="font-serif font-bold text-4xl sm:text-5xl text-[#e0a861] tracking-tight">
                  <AnimatedCounter value={ecclesiaCount} suffix="+" />
                </div>
                <div className="text-xs font-bold tracking-widest text-[#f8f4e3]/80 uppercase">Philippine Ecclesias</div>
              </div>
            </StaggerItem>

            <StaggerItem className="pt-8 md:pt-0 group">
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="h-10 w-10 rounded-full bg-[#e0a861]/15 text-[#e0a861] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <Users weight="duotone" className="h-5 w-5" />
                </div>
                <div className="font-serif font-bold text-4xl sm:text-5xl text-[#e0a861] tracking-tight">
                  <AnimatedCounter value={youthCount} suffix="+" />
                </div>
                <div className="text-xs font-bold tracking-widest text-[#f8f4e3]/80 uppercase">Youth & Friends</div>
              </div>
            </StaggerItem>

            <StaggerItem className="pt-8 md:pt-0 group">
              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="h-10 w-10 rounded-full bg-[#e0a861]/15 text-[#e0a861] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <BookOpen weight="duotone" className="h-5 w-5" />
                </div>
                <div className="font-serif font-bold text-4xl sm:text-5xl text-[#e0a861] tracking-tight">
                  <AnimatedCounter value={100} suffix="%" />
                </div>
                <div className="text-xs font-bold tracking-widest text-[#f8f4e3]/80 uppercase">Scripture-Rooted</div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 2. PILLARS / MISSION SECTION (Asymmetric 3D Bento Grid) */}
      <section className="py-28 bg-cream-surface relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="space-y-4 mb-14 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9a6423] dark:text-[#f0be7c] px-3 py-1 rounded-full bg-[#e0a861]/15 border border-[#e0a861]/30">
              Our Core Foundations
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2c3324] dark:text-[#fefcf1] max-w-2xl leading-tight">
              What We Stand For
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Pillar 1 (Hero Cell) */}
            <StaggerItem className="lg:col-span-8">
              <InteractiveCard className="h-full rounded-3xl border border-[#e6dfcb] dark:border-[#323d2b] bg-white dark:bg-[#131710] p-8 sm:p-10 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#e0a861]/60 transition-all duration-300">
                <div className="flex items-center justify-between gap-4 mb-8">
                  <div className="h-14 w-14 rounded-2xl bg-[#fbf1e2] dark:bg-[#252e1f] text-[#e0a861] flex items-center justify-center shadow-xs">
                    <BookOpen weight="duotone" className="h-7 w-7 text-[#9a6423] dark:text-[#f0be7c]" />
                  </div>
                  <span className="text-xs font-bold text-[#9a6423] dark:text-[#f0be7c] uppercase tracking-wider bg-[#fbf1e2] dark:bg-[#252e1f] px-3 py-1 rounded-full border border-[#e0a861]/30">
                    Pillar 01
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-[#2c3324] dark:text-[#fefcf1] mb-4">
                    Faithful Bible Study
                  </h3>
                  <p className="text-lg text-[#5a634e] dark:text-[#a3ab98] leading-relaxed max-w-xl">
                    We believe the Holy Scriptures are the inspired Word of God. Our camps
                    and monthly circles focus on deep, practical study of Biblical truth and
                    the Gospel of the Kingdom.
                  </p>
                </div>
              </InteractiveCard>
            </StaggerItem>

            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Pillar 2 */}
              <StaggerItem className="flex-1">
                <InteractiveCard className="h-full rounded-3xl border border-[#e6dfcb] dark:border-[#323d2b] bg-[#e0a861]/10 dark:bg-[#e0a861]/5 p-8 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#e0a861]/60 transition-all duration-300">
                  <div className="h-12 w-12 rounded-xl bg-white/60 dark:bg-[#252e1f] text-[#e0a861] flex items-center justify-center mb-6 shadow-xs">
                    <Users weight="duotone" className="h-6 w-6 text-[#9a6423] dark:text-[#f0be7c]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#2c3324] dark:text-[#fefcf1] mb-2">
                      Island-Wide Fellowship
                    </h3>
                    <p className="text-sm text-[#5a634e] dark:text-[#a3ab98] leading-relaxed">
                      Uniting young believers across Luzon, Visayas, and Mindanao for mutual encouragement and spiritual growth.
                    </p>
                  </div>
                </InteractiveCard>
              </StaggerItem>

              {/* Pillar 3 */}
              <StaggerItem className="flex-1">
                <InteractiveCard className="h-full rounded-3xl border border-[#e6dfcb] dark:border-[#323d2b] bg-white dark:bg-[#131710] p-8 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-[#e0a861]/60 transition-all duration-300">
                  <div className="h-12 w-12 rounded-xl bg-[#fbf1e2] dark:bg-[#252e1f] text-[#e0a861] flex items-center justify-center mb-6 shadow-xs">
                    <Sparkle weight="duotone" className="h-6 w-6 text-[#9a6423] dark:text-[#f0be7c]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#2c3324] dark:text-[#fefcf1] mb-2">
                      Ministry & Service
                    </h3>
                    <p className="text-sm text-[#5a634e] dark:text-[#a3ab98] leading-relaxed">
                      Empowering the next generation to serve in local ecclesias and preach the Gospel of the Kingdom.
                    </p>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            </div>

            <StaggerItem className="lg:col-span-12">
              <ScriptureRotator />
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* 3. FEATURED UPCOMING EVENTS (LIVE DB) */}
      <section className="py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pb-12">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#9a6423] dark:text-[#f0be7c] px-3 py-1 rounded-full bg-[#e0a861]/15 border border-[#e0a861]/30">
                Nationwide Gatherings
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2c3324] dark:text-[#fefcf1]">
                Upcoming Gatherings
              </h2>
              <p className="text-lg text-[#5a634e] dark:text-[#a3ab98]">
                Mark your calendars and preview upcoming camp and fellowship schedules across Philippine ecclesias.
              </p>
            </div>
            <Link href="/events">
              <Button variant="outline" size="md" className="gap-2 rounded-full px-6 hover:scale-105 transition-all">
                <span>View All Events</span>
                <ArrowRight weight="bold" className="h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>

            <EventGrid
              events={featuredEvents}
              emptyTitle="New Camp Schedules Coming Soon"
              emptyDescription="PCYC youth committee is currently preparing the next upcoming national camp and study circles. Check back soon for registration dates!"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 4. MERCHANDISE & FUNDRAISING HIGHLIGHT (LIVE DB) */}
      <section className="py-28 bg-cream-surface border-y border-[#e6dfcb] dark:border-[#323d2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pb-12">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#9a6423] dark:text-[#f0be7c] px-3 py-1 rounded-full bg-[#e0a861]/15 border border-[#e0a861]/30">
                Youth Mission Store
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2c3324] dark:text-[#fefcf1]">
                Wear the Message
              </h2>
              <p className="text-lg text-[#5a634e] dark:text-[#a3ab98]">
                100% of merchandise proceeds go towards youth camp travel subsidies and study materials for island delegates.
              </p>
            </div>
            <Link href="/merch">
              <Button variant="outline" size="md" className="gap-2 rounded-full px-6 bg-white dark:bg-[#131710] hover:scale-105 transition-all">
                <span>View Full Store</span>
                <ArrowRight weight="bold" className="h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <ProductGrid
              products={featuredProducts}
              emptyTitle="Merch Catalog Updating"
              emptyDescription="New PCYC apparel, camp shirts, and study accessories will be added shortly. Thank you for supporting our youth ministry!"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 5. SCRIPTURAL CALL TO ACTION (Atmospheric Glowing Portal) */}
      <section className="bg-[#2c3324] text-[#fefcf1] py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#e0a861]/20 via-transparent to-transparent pointer-events-none" />
        <ScrollReveal className="relative max-w-4xl mx-auto px-4 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e0a861]/15 border border-[#e0a861]/30 text-xs font-bold text-[#e0a861]">
            <Heart weight="fill" className="h-4 w-4" />
            <span>Open to All Youth & Seekers of Truth</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#fefcf1] leading-tight">
            Are you a Christadelphian youth or looking to study the Bible?
          </h2>
          <p className="text-lg sm:text-xl text-[#f8f4e3]/80 max-w-2xl mx-auto font-light leading-relaxed">
            Whether you are baptized, unbaptized, or exploring the Scriptures as a friend,
            there is a place for you in the Philippine Christadelphian Youth Circle.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button variant="primary" size="lg" className="gap-2 bg-[#e0a861] text-[#2c3324] hover:bg-[#f0be7c] hover:scale-105 transition-all rounded-full px-8 shadow-lg shadow-[#e0a861]/20">
                <Users weight="bold" className="h-5 w-5" />
                <span>Create Your Account</span>
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-[#fefcf1] hover:bg-white/10 hover:text-white rounded-full px-8"
              >
                <span>Read About Our Faith</span>
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

