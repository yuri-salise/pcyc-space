import React from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUserProfile } from '@/lib/db/queries/users';
import { getAdminAllReviews } from '@/lib/db/queries/reviews';
import { AdminReviewsList } from './admin-reviews-list';
import { AdminPageHeader } from '../../admin-page-header';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Customer Reviews Moderation — PCYC Space Admin',
  description: 'Moderate merchandise product ratings, hide inappropriate comments, and manage customer reviews.',
};

export default async function AdminReviewsPage() {
  const profile = await getCurrentUserProfile();
  if (!profile || (profile.role !== 'ADMIN' && profile.role !== 'SUPERADMIN')) {
    redirect('/portal');
  }

  const reviewsList = await getAdminAllReviews();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Reviews"
        description="Comments from buyers. Hide anything that should not be public."
      />

      {/* Main Reviews Moderation List */}
      <AdminReviewsList initialReviews={reviewsList} />
    </div>
  );
}
