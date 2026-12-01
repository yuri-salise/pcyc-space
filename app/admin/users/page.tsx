import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUserProfile, getPaginatedUsersForAdmin } from '@/lib/db/queries/users';
import { getAllEcclesias } from '@/lib/db/queries/ecclesias';
import { AdminPageHeader } from '../admin-page-header';
import { AdminUsersList } from './admin-users-list';
import { buttonClass } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'PCYC Member Directory & Access Control | Admin',
  description: 'Manage member roles, baptism verification, privacy controls, and admin privileges.',
};

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const currentAdmin = await getCurrentUserProfile();
  if (!currentAdmin || (currentAdmin.role !== 'ADMIN' && currentAdmin.role !== 'SUPERADMIN')) {
    redirect('/portal');
  }

  const resolvedParams = await searchParams;
  const page = typeof resolvedParams.page === 'string' ? parseInt(resolvedParams.page, 10) || 1 : 1;
  const search = typeof resolvedParams.search === 'string' ? resolvedParams.search : undefined;
  const role = typeof resolvedParams.role === 'string' ? resolvedParams.role : undefined;
  const designation = typeof resolvedParams.designation === 'string' ? resolvedParams.designation : undefined;
  const ecclesia = typeof resolvedParams.ecclesia === 'string' ? resolvedParams.ecclesia : undefined;
  const status = typeof resolvedParams.status === 'string' ? resolvedParams.status : undefined;

  const [usersData, ecclesiasList] = await Promise.all([
    getPaginatedUsersForAdmin({
      page,
      pageSize: 15,
      search,
      role,
      designation,
      ecclesia,
      status,
    }),
    getAllEcclesias(),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Members"
        description="Everyone with an account. Update their details or change what they can do."
        actions={
          <Link href="/admin/users/new" className={buttonClass({ className: 'gap-2' })}>
            <Plus className="h-4 w-4" aria-hidden />
            Add a member
          </Link>
        }
      />

      {/* Main Interactive User List */}
      <AdminUsersList
        initialUsers={usersData.users}
        totalCount={usersData.totalCount}
        currentPage={usersData.page}
        pageSize={usersData.pageSize}
        totalPages={usersData.totalPages}
        ecclesiasList={ecclesiasList}
        currentAdminRole={currentAdmin.role}
        currentAdminId={currentAdmin.id}
      />
    </div>
  );
}
