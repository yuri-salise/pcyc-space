import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { getCurrentUserProfile } from '@/lib/db/queries/users';
import { getCurrentUserNotifications, getUnreadNotificationCount } from '@/lib/db/queries/notifications';
import { getCachedAdminOverviewMetrics } from '@/lib/db/queries/cached';
import { NotificationBell } from '@/components/domain/notifications/notification-bell';
import { NavUserMenu } from '@/components/layout/nav-user-menu';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { AdminMenuButton, AdminSidebar } from './admin-nav';
import { ArrowSquareOut } from '@phosphor-icons/react/dist/ssr';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'PCYC Admin',
  description: 'Manage the Philippine Christadelphian Youth Circle website.',
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getCurrentUserProfile();

  // Guard: Must be authenticated and have ADMIN or SUPERADMIN role
  if (!profile) {
    redirect('/login?redirectTo=/admin');
  }

  if (profile.role !== 'ADMIN' && profile.role !== 'SUPERADMIN') {
    redirect('/portal');
  }

  const [notifications, unreadCount, metrics] = await Promise.all([
    getCurrentUserNotifications(10),
    getUnreadNotificationCount(profile.id),
    getCachedAdminOverviewMetrics(),
  ]);

  return (
    <div className="min-h-screen bg-cream print:bg-transparent print:min-h-0 flex flex-col">
      <header className="glass-bar sticky top-0 z-40 border-b border-[var(--border)] print:hidden">
        <div className="max-w-[90rem] mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <AdminMenuButton pendingOrders={metrics.pendingOrdersCount} />
            <Link href="/admin" className="flex items-center gap-3 min-w-0">
              <span className="hidden sm:grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#2c3324] p-1.5">
                <Image src="/images/logo/pcyc-transparent-logo.png" alt="" width={32} height={32} />
              </span>
              <span className="font-serif text-lg font-bold truncate text-[#2c3324] dark:text-[#fefcf1]">
                PCYC Admin
              </span>
            </Link>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-gold-ink hover:bg-black/5 dark:hover:bg-white/5"
            >
              View website
              <ArrowSquareOut weight="bold" className="h-4 w-4" aria-hidden />
            </Link>
            <ThemeToggle />
            <NotificationBell initialNotifications={notifications} initialUnreadCount={unreadCount} />
            <NavUserMenu profile={profile} />
          </div>
        </div>
      </header>

      <div className="max-w-[90rem] w-full mx-auto flex-1 flex gap-8 px-4 sm:px-6 py-8 print:block print:p-0 print:m-0 print:max-w-none">
        <AdminSidebar pendingOrders={metrics.pendingOrdersCount} />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
