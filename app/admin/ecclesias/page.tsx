import React from 'react';
import Link from 'next/link';
import { getAllEcclesias } from '@/lib/db/queries/ecclesias';
import { AdminPageHeader } from '../admin-page-header';
import { AdminEcclesiasList } from './admin-ecclesias-list';
import { buttonClass } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Philippine Ecclesia Directory — PCYC Space Admin',
  description: 'Manage verified Christadelphian ecclesias across Luzon, Visayas, and Mindanao.',
};

export default async function AdminEcclesiasPage() {
  const ecclesiaList = await getAllEcclesias();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Ecclesias"
        description="Meeting places shown on the map, the About page, and the registration form."
        actions={
          <Link href="/admin/ecclesias/new" className={buttonClass({ className: 'gap-2' })}>
            <Plus className="h-4 w-4" aria-hidden />
            Add an ecclesia
          </Link>
        }
      />

      {/* Ecclesia List with Region Filter, Search & Pagination */}
      <AdminEcclesiasList ecclesias={ecclesiaList} />
    </div>
  );
}
