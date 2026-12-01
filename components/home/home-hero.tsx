import Image from 'next/image';
import Link from 'next/link';
import { CalendarDots } from '@phosphor-icons/react/dist/ssr';
import { buttonClass } from '@/components/ui/button';
import { HeroGlow } from '@/components/ui/hero-glow';
import { ScrollProgress } from '@/components/scroll/scroll-progress';
import { LitWords } from '@/components/scroll/lit-words';
import { VERSES } from '@/lib/scripture';

/** The page opens on the emblem; scrolling flies the camera into it until it becomes the next scene. */
export function HomeHero() {
  return (
    <ScrollProgress className="film-hero" offset={['start start', 'end end']}>
      <section className="film-stage bg-cream">
        <HeroGlow />

        <div aria-hidden className="film-disc-wrap">
          <span className="film-ring" />
          <span className="film-ring" />
          <span className="film-ring" />
          <div className="film-disc" />
        </div>
        <div className="film-logo">
          <Image
            src="/images/logo/pcyc-transparent-logo.png"
            alt="PCYC emblem"
            fill
            sizes="(min-width: 1024px) 26vw, 52vw"
            className="object-contain"
            priority
          />
        </div>

        <div className="film-copy">
          <div className="hero-enter space-y-6 max-w-xl">
            <p className="text-sm font-semibold text-gold-ink">Philippine Christadelphian Youth Circle</p>
            <h1 className="hero-title font-serif font-semibold text-[#2c3324] dark:text-[#fefcf1]">
              United in Faith.
              <span className="gold-sweep block italic">Growing in Christ.</span>
            </h1>
            <p className="text-lg sm:text-xl leading-relaxed text-[#4d5542] dark:text-[#b5bcab]">
              Connecting brothers, sisters, and friends across Luzon, Visayas and Mindanao for Bible camps, fellowship,
              and faith.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/events" className={buttonClass({ variant: 'secondary', size: 'lg' })}>
                <CalendarDots weight="bold" className="h-5 w-5" aria-hidden />
                Explore Youth Camps
              </Link>
              <Link href="/about" className={buttonClass({ variant: 'outline', size: 'lg' })}>
                About Our Faith
              </Link>
            </div>
          </div>
        </div>

        <figure className="film-verse">
          <blockquote className="font-serif font-medium text-[#fefcf1]">
            <LitWords text={VERSES.kingdom.text} />
          </blockquote>
          <figcaption className="pt-6 text-sm font-semibold text-[#e0a861]">{VERSES.kingdom.ref}, KJV</figcaption>
        </figure>
      </section>
    </ScrollProgress>
  );
}
