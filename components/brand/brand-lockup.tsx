import Link from 'next/link';
import { PcycLogo } from '@/components/brand/pcyc-logo';
import { cn } from '@/lib/utils';

/** The animated mark with SPACE spread underneath, linking home. Size it with logoClassName. */
export function BrandLockup({
  className,
  logoClassName = 'h-9 sm:h-10',
}: {
  className?: string;
  logoClassName?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="PCYC Space, home"
      className={cn(
        'group inline-flex flex-col items-stretch rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]',
        className
      )}
    >
      <div>
        <PcycLogo cropped className={cn('w-auto text-[#2c3324] dark:text-[#fefcf1]', logoClassName)} />
      </div>
      <span aria-hidden className="brand-word">
        {'SPACE'.split('').map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </span>
    </Link>
  );
}
