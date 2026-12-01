import { cn } from '@/lib/utils';

/** Static CSS light. The previous animated blurred orbs repainted every frame on every hero. */
export function HeroGlow({ className }: { className?: string }) {
  return <div aria-hidden className={cn('hero-light absolute inset-0 pointer-events-none', className)} />;
}
