'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CaretLeft, CaretRight, Quotes } from '@phosphor-icons/react';
import { ALL_VERSES } from '@/lib/scripture';

/** The reader moves between passages; nothing advances on its own. */
export function ScriptureRotator() {
  const [index, setIndex] = useState(0);
  const verse = ALL_VERSES[index];
  const move = (step: number) =>
    setIndex((current) => (current + step + ALL_VERSES.length) % ALL_VERSES.length);

  return (
    <section
      aria-label="Scripture passages"
      className="neu-forest rounded-[2rem] p-8 sm:p-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-4 min-w-0">
        <Quotes weight="fill" className="h-8 w-8 shrink-0 text-[#e0a861]" aria-hidden />
        <div aria-live="polite" className="min-h-[9rem] sm:min-h-[7rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={verse.ref}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-2"
            >
              <p className="font-serif text-xl sm:text-2xl leading-snug text-[#fefcf1]">
                &ldquo;{verse.text}&rdquo;
              </p>
              <cite className="block text-sm font-semibold not-italic text-[#e0a861]">{verse.ref}, KJV</cite>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <button type="button" onClick={() => move(-1)} aria-label="Previous passage" className="scripture-step">
          <CaretLeft weight="bold" className="h-4 w-4" />
        </button>
        <span className="text-xs tabular-nums text-[#f8f4e3]/80">
          {index + 1} of {ALL_VERSES.length}
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Next passage" className="scripture-step">
          <CaretRight weight="bold" className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
