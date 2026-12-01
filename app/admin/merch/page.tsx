import React from 'react';
import Link from 'next/link';
import { getAllProducts } from '@/lib/db/queries/products';
import { AdminPageHeader } from '../admin-page-header';
import { AdminMerchList } from './admin-merch-list';
import { buttonClass } from '@/components/ui/button';
import { Plus } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Merchandise Inventory — PCYC Space Admin',
  description: 'Manage PCYC apparel, camp shirts, accessories, and stock quantities.',
};

export default async function AdminMerchPage() {
  const productsList = await getAllProducts();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Shop items"
        description="What members can order, with prices, sizes, and how many are left."
        actions={
          <Link href="/admin/merch/new" className={buttonClass({ className: 'gap-2' })}>
            <Plus className="h-4 w-4" aria-hidden />
            Add a shop item
          </Link>
        }
      />

      {/* Inventory List with Search, Filters & Pagination */}
      <AdminMerchList products={productsList} />
    </div>
  );
}
