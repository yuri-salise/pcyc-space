'use client';

import { usePathname } from 'next/navigation';

/** The admin area has its own navigation, so the public header and footer stay out of it. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname()?.startsWith('/admin') ? null : children;
}
