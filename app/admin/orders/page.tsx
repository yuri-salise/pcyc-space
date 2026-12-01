import React from 'react';
import Link from 'next/link';
import { getAllOrdersWithReceipts } from '@/lib/db/queries/orders';
import { getCachedPaymentSettings } from '@/lib/db/queries/cached';
import { AdminPageHeader } from '../admin-page-header';
import { AdminOrdersList } from './admin-orders-list';
import { buttonClass } from '@/components/ui/button';
import { Printer } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Orders & Receipts Management — PCYC Space Admin',
  description: 'Verify member payments and manage merchandise transactions.',
};

export default async function AdminOrdersPage() {
  const [ordersList, paymentSettings] = await Promise.all([
    getAllOrdersWithReceipts(),
    getCachedPaymentSettings(),
  ]);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Orders"
        description="Check each payment receipt, then approve it or ask the buyer to send a new one."
        actions={
          <Link href="/admin/orders/print" className={buttonClass({ variant: 'outline', className: 'gap-2' })}>
            <Printer className="h-4 w-4" aria-hidden />
            Print order list
          </Link>
        }
      />

      {/* Orders List with Search, Filter Tabs & Pagination */}
      <AdminOrdersList orders={ordersList} paymentSettings={paymentSettings} />
    </div>
  );
}
