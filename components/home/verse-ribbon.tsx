'use client';

import { useState } from 'react';
import { Pause, Play } from '@phosphor-icons/react';
import { Marquee } from '@/components/ui/marquee';
import { VERSES } from '@/lib/scripture';

const RIBBON = [VERSES.creator, VERSES.unity, VERSES.iron, VERSES.lamp, VERSES.kingdom];

/** Moving text needs a pause control, not only pause on hover. */
export function VerseRibbon() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`relative bg-[#23291c] text-[#fefcf1] border-y border-[#3d4632] ${paused ? 'ribbon-paused' : ''}`}>
      <Marquee speed={70} className="[--gap:3.5rem] py-4">
        {RIBBON.map((verse) => (
          <p key={verse.ref} className="flex items-baseline gap-3 whitespace-nowrap">
            <span className="font-serif italic text-lg">&ldquo;{verse.text}&rdquo;</span>
            <span className="text-xs font-semibold text-[#e0a861]">{verse.ref}</span>
          </p>
        ))}
      </Marquee>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play moving verses' : 'Pause moving verses'}
        className="scripture-step absolute right-3 top-1/2 -translate-y-1/2 !bg-[#2c3324]"
      >
        {paused ? <Play weight="fill" className="h-4 w-4" /> : <Pause weight="fill" className="h-4 w-4" />}
      </button>
    </div>
  );
}
