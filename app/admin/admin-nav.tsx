'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Buildings,
  CalendarDots,
  ChatCircleText,
  GearSix,
  House,
  List,
  Receipt,
  TShirt,
  UsersThree,
  type Icon,
} from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { springs } from '@/lib/motion';
import { Sheet } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
  hint: string;
  icon: Icon;
}

const GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Daily work',
    items: [
      { href: '/admin', label: 'Home', hint: 'What needs you today', icon: House },
      { href: '/admin/orders', label: 'Orders', hint: 'Check payments', icon: Receipt },
      { href: '/admin/events', label: 'Events', hint: 'Camps and sign-ups', icon: CalendarDots },
    ],
  },
  {
    title: 'Website content',
    items: [
      { href: '/admin/merch', label: 'Shop items', hint: 'Prices and stock', icon: TShirt },
      { href: '/admin/merch/reviews', label: 'Reviews', hint: 'Buyer comments', icon: ChatCircleText },
      { href: '/admin/ecclesias', label: 'Ecclesias', hint: 'Meeting places', icon: Buildings },
    ],
  },
  {
    title: 'People and setup',
    items: [
      { href: '/admin/users', label: 'Members', hint: 'Accounts and roles', icon: UsersThree },
      { href: '/admin/settings', label: 'Settings', hint: 'Payment details', icon: GearSix },
    ],
  },
];

const HREFS = GROUPS.flatMap((group) => group.items.map((item) => item.href));

/** The longest matching link wins, so Reviews does not also light up Shop items. */
function activeHref(pathname: string): string {
  return (
    HREFS.filter((href) => pathname === href || (href !== '/admin' && pathname.startsWith(`${href}/`))).sort(
      (a, b) => b.length - a.length
    )[0] ?? '/admin'
  );
}

function NavLinks({ pendingOrders, onNavigate }: { pendingOrders: number; onNavigate?: () => void }) {
  const active = activeHref(usePathname() ?? '/admin');
  const layoutId = useId();
  return (
    <nav aria-label="Admin" className="space-y-6">
      {GROUPS.map((group) => (
        <div key={group.title}>
          <p className="px-3 pb-2 text-xs font-semibold text-[#555b4e] dark:text-[#a3ab98]">{group.title}</p>
          <ul className="space-y-1">
            {group.items.map(({ href, label, hint, icon: ItemIcon }) => {
              const isActive = href === active;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative isolate flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 text-[#2c3324] dark:text-[#fefcf1] active:scale-[0.98] transition-transform',
                      !isActive && 'hover:bg-black/5 dark:hover:bg-white/5'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={layoutId}
                        transition={springs.default}
                        className="neu-inset absolute inset-0 -z-10 rounded-2xl"
                      />
                    )}
                    <ItemIcon
                      weight={isActive ? 'fill' : 'regular'}
                      className="h-5 w-5 shrink-0 text-gold-ink"
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block text-sm font-semibold">{label}</span>
                      <span className="block text-xs text-[#555b4e] dark:text-[#a3ab98]">{hint}</span>
                    </span>
                    {href === '/admin/orders' && pendingOrders > 0 && (
                      <span className="rounded-full bg-[#e0a861] px-2 py-0.5 text-xs font-semibold text-[#22291b] tabular-nums">
                        {pendingOrders}
                        <span className="sr-only"> waiting</span>
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminSidebar({ pendingOrders }: { pendingOrders: number }) {
  return (
    <aside className="hidden lg:block w-64 shrink-0 print:hidden">
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto p-1 pr-3">
        <NavLinks pendingOrders={pendingOrders} />
      </div>
    </aside>
  );
}

export function AdminMenuButton({ pendingOrders }: { pendingOrders: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        className="neu-sm flex h-11 items-center gap-2 rounded-2xl px-4 text-sm font-semibold cursor-pointer"
      >
        <List weight="bold" className="h-5 w-5" aria-hidden />
        Menu
      </button>
      <Sheet isOpen={open} onClose={() => setOpen(false)} title="Admin menu">
        <NavLinks pendingOrders={pendingOrders} onNavigate={() => setOpen(false)} />
      </Sheet>
    </div>
  );
}
