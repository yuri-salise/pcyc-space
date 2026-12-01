import { cn } from '@/lib/utils';

/** Drifting light. CSS gradients moved by transform only, so there is no blur filter to repaint. */
export function HeroGlow({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('hero-light absolute inset-0 pointer-events-none', className)}>
      <span />
      <span />
      <span />
    </div>
  );
}
