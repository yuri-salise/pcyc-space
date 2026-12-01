import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { buttonClass } from '@/components/ui/button';
import { getCachedAdminOverviewMetrics } from '@/lib/db/queries/cached';
import { getAllEvents } from '@/lib/db/queries/events';
import { getCurrentUserProfile } from '@/lib/db/queries/users';
import { formatEventSchedule } from '@/lib/utils';
import { AdminPageHeader } from './admin-page-header';
import {
  Buildings,
  CalendarPlus,
  CaretRight,
  CheckCircle,
  Receipt,
  TShirt,
  UserPlus,
} from '@phosphor-icons/react/dist/ssr';

export const dynamic = 'force-dynamic';

const TASKS = [
  { href: '/admin/events/new', title: 'Add an event', text: 'Publish a camp or study day', icon: CalendarPlus },
  { href: '/admin/merch/new', title: 'Add a shop item', text: 'Set its price, sizes and stock', icon: TShirt },
  { href: '/admin/users/new', title: 'Add a member', text: 'Create an account for someone', icon: UserPlus },
  { href: '/admin/ecclesias/new', title: 'Add an ecclesia', text: 'Show a meeting place on the map', icon: Buildings },
];

export default async function AdminDashboardPage() {
  const [profile, metrics, eventsList] = await Promise.all([
    getCurrentUserProfile(),
    getCachedAdminOverviewMetrics(),
    getAllEvents(),
  ]);

  const now = new Date();
  const upcoming = eventsList
    .filter((event) => event.status !== 'ARCHIVED' && event.status !== 'CANCELLED' && new Date(event.endDate) >= now)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, 4);
  const waiting = metrics.pendingOrdersCount;

  const totals = [
    { href: '/admin/users', label: 'Members', value: metrics.totalMembers },
    { href: '/admin/events', label: 'Events', value: metrics.totalEvents },
    { href: '/admin/merch', label: 'Shop items', value: metrics.totalProducts },
    { href: '/admin/ecclesias', label: 'Ecclesias', value: metrics.totalEcclesias },
  ];

  return (
    <div className="space-y-10">
      <AdminPageHeader
        title={`Welcome, ${profile?.firstName ?? 'friend'}`}
        description="Here is what needs you today, and the things you do most often."
      />

      <section
        aria-label="Needs your attention"
        className="neu-forest rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      >
        <div className="flex items-center gap-4">
          {waiting > 0 ? (
            <Receipt weight="duotone" className="h-10 w-10 shrink-0 text-[#e0a861]" aria-hidden />
          ) : (
            <CheckCircle weight="duotone" className="h-10 w-10 shrink-0 text-[#e0a861]" aria-hidden />
          )}
          <div>
            <h2 className="font-serif text-2xl font-semibold">
              {waiting > 0
                ? `${waiting} ${waiting === 1 ? 'order is' : 'orders are'} waiting`
                : 'No orders are waiting'}
            </h2>
            <p className="text-[#f8f4e3]/85">
              {waiting > 0
                ? 'These orders are not paid yet, or have a receipt to check.'
                : 'New orders will appear here when members place them.'}
            </p>
          </div>
        </div>
        {waiting > 0 && (
          <Link href="/admin/orders" className={buttonClass({ size: 'lg', className: 'shrink-0' })}>
            Check orders
          </Link>
        )}
      </section>

      <section aria-labelledby="tasks-heading" className="space-y-4">
        <h2 id="tasks-heading" className="font-serif text-2xl font-semibold">What would you like to do?</h2>
        <ul className="grid gap-5 sm:grid-cols-2">
          {TASKS.map(({ href, title, text, icon: TaskIcon }) => (
            <li key={href}>
              <Link
                href={href}
                className="neu-sm flex items-center gap-4 rounded-3xl p-5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span className="neu-inset grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-gold-ink">
                  <TaskIcon weight="duotone" className="h-6 w-6" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-sm text-[#565d4b] dark:text-[#a3ab98]">{text}</span>
                </span>
                <CaretRight weight="bold" className="h-4 w-4 shrink-0 text-gold-ink" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="events-heading" className="neu-sm rounded-3xl p-6">
          <div className="flex items-center justify-between gap-4 pb-4">
            <h2 id="events-heading" className="font-serif text-xl font-semibold">Coming up</h2>
            <Link href="/admin/events" className="text-sm font-semibold text-gold-ink hover:underline">All events</Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="text-[#565d4b] dark:text-[#a3ab98]">No upcoming events. Add one to show it on the website.</p>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {upcoming.map((event) => (
                <li key={event.id}>
                  <Link
                    href={`/admin/events/${event.id}/edit`}
                    className="flex items-center justify-between gap-4 py-3 hover:text-gold-ink"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold truncate">{event.title}</span>
                      <span className="block text-sm text-[#565d4b] dark:text-[#a3ab98]">
                        {formatEventSchedule(event.startDate, event.endDate)}
                      </span>
                    </span>
                    <Badge variant={event.isPublished ? 'success' : 'cream'} size="sm">
                      {event.isPublished ? 'On website' : 'Hidden draft'}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="totals-heading" className="neu-sm rounded-3xl p-6">
          <h2 id="totals-heading" className="font-serif text-xl font-semibold pb-4">At a glance</h2>
          <ul className="grid grid-cols-2 gap-4">
            {totals.map(({ href, label, value }) => (
              <li key={href}>
                <Link href={href} className="neu-inset block rounded-2xl p-4">
                  <span className="block font-serif text-3xl font-semibold tabular-nums">{value}</span>
                  <span className="block text-sm text-[#565d4b] dark:text-[#a3ab98]">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
