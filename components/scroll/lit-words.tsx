import type React from 'react';

/** Words light up in turn as --p of the nearest ScrollProgress grows. */
export function LitWords({ text }: { text: string }) {
  const words = text.split(' ');
  return words.map((word, i) => (
    <span key={i} className="lit-word" style={{ '--i': i / words.length } as React.CSSProperties}>
      {word}{' '}
    </span>
  ));
}
