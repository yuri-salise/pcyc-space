import React from 'react';
import { ScrollProgress } from '@/components/scroll/scroll-progress';
import { HeroGlow } from '@/components/ui/hero-glow';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  accent?: string;
  description: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  tone?: 'cream' | 'forest';
}

/** Copy is visible in the server HTML: hero text must never wait for hydration to appear. */
export function PageHero({ eyebrow, title, accent, description, actions, aside, tone = 'cream' }: PageHeroProps) {
  const forest = tone === 'forest';
  return (
    <ScrollProgress offset={['start start', 'end start']}>
    <section className={cn('relative overflow-hidden', forest ? 'hero-forest' : 'bg-cream')}>
      <HeroGlow />
      <div
        className={cn(
          'hero-leave relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 grid gap-12 items-center',
          aside && 'lg:grid-cols-[1.15fr_1fr]'
        )}
      >
        <div className={cn('hero-enter space-y-6', !aside && 'max-w-4xl')}>
          <p className={cn('text-sm font-semibold', forest ? 'text-[#e0a861]' : 'text-gold-ink')}>{eyebrow}</p>
          <h1
            className={cn(
              'hero-title font-serif font-semibold',
              forest ? 'text-[#fefcf1]' : 'text-[#2c3324] dark:text-[#fefcf1]'
            )}
          >
            {title}
            {accent && (
              <span className="gold-sweep block italic">{accent}</span>
            )}
          </h1>
          <p
            className={cn(
              'text-lg sm:text-xl leading-relaxed max-w-2xl',
              forest ? 'text-[#f8f4e3]/85' : 'text-[#4d5542] dark:text-[#b5bcab]'
            )}
          >
            {description}
          </p>
          {actions && <div className="flex flex-col sm:flex-row gap-4 pt-2">{actions}</div>}
        </div>
        {aside && <div className="hero-enter hero-enter-late w-full">{aside}</div>}
      </div>
    </section>
    </ScrollProgress>
  );
}
