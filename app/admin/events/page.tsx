import React from 'react';
import Link from 'next/link';
import { buttonClass } from '@/components/ui/button';
import { getAllEvents } from '@/lib/db/queries/events';
import { AdminPageHeader } from '../admin-page-header';
import { AdminEventsList } from './admin-events-list';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminEventsPage() {
  const eventsList = await getAllEvents();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Events"
        description="Add camps and study days, choose what shows on the website, and see who signed up."
        actions={
          <Link href="/admin/events/new" className={buttonClass({ className: 'gap-2' })}>
            <Plus className="h-4 w-4" aria-hidden />
            Add an event
          </Link>
        }
      />

      {/* Interactive Events Management Table & Modals */}
      <AdminEventsList events={eventsList} />
    </div>
  );
}
