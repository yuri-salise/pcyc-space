import type React from 'react';
import { BookOpen, HandHeart, UsersThree } from '@phosphor-icons/react/dist/ssr';
import { ScrollProgress } from '@/components/scroll/scroll-progress';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Faithful Bible Study',
    text: 'We believe the Holy Scriptures are the inspired Word of God. Our camps and monthly circles focus on deep, practical study of Biblical truth and the Gospel of the Kingdom.',
  },
  {
    icon: UsersThree,
    title: 'Island-Wide Fellowship',
    text: 'Uniting young believers across Luzon, Visayas, and Mindanao for mutual encouragement and spiritual growth.',
  },
  {
    icon: HandHeart,
    title: 'Ministry & Service',
    text: 'Empowering the next generation to serve in local ecclesias and preach the Gospel of the Kingdom.',
  },
];

/** A sideways tracking shot on wide screens; an ordinary stack everywhere else. */
export function PillarsFilm() {
  return (
    <ScrollProgress className="film-track" offset={['start start', 'end end']}>
      <section aria-labelledby="pillars-heading" className="film-track-stage bg-cream-surface">
        <h2
          id="pillars-heading"
          className="film-track-title font-serif text-4xl sm:text-5xl font-semibold text-[#2c3324] dark:text-[#fefcf1]"
        >
          What We Stand For
        </h2>
        <ul className="film-track-rail">
          {PILLARS.map(({ icon: PillarIcon, title, text }, i) => (
            <li key={title} className="film-panel neu" style={{ '--i': i } as React.CSSProperties}>
              <span className="neu-inset grid h-16 w-16 lg:h-24 lg:w-24 place-items-center rounded-3xl text-gold-ink">
                <PillarIcon weight="duotone" className="h-8 w-8 lg:h-12 lg:w-12" aria-hidden />
              </span>
              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-6xl font-semibold tracking-tight text-[#2c3324] dark:text-[#fefcf1]">{title}</h3>
                <p className="text-lg lg:text-2xl max-w-3xl leading-relaxed text-[#4d5542] dark:text-[#b5bcab]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </ScrollProgress>
  );
}
