import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/lib/db';
import { eventRegistrations } from '@/lib/db/schema/events';
import { orders, paymentReceipts } from '@/lib/db/schema/orders';
import { getCurrentUserProfile } from '@/lib/db/queries/users';
import { receiptObjectName } from '@/lib/receipts';
import { createAdminClient } from '@/lib/supabase/admin';
import { logger } from '@/lib/logger';

// One answer for "missing" and "not yours", so ids cannot be probed.
const notFound = () => new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });

/** Streams a payment receipt to its owner or an admin. The id is an order receipt or an event registration. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) return notFound();

  const profile = await getCurrentUserProfile();
  if (!profile) return notFound();

  try {
    const [orderReceipt] = await db
      .select({ ownerId: orders.userId, stored: paymentReceipts.receiptImageUrl })
      .from(paymentReceipts)
      .innerJoin(orders, eq(orders.id, paymentReceipts.orderId))
      .where(eq(paymentReceipts.id, id))
      .limit(1);
    const [registration] = orderReceipt
      ? []
      : await db
          .select({ ownerId: eventRegistrations.userId, stored: eventRegistrations.receiptImageUrl })
          .from(eventRegistrations)
          .where(eq(eventRegistrations.id, id))
          .limit(1);

    const receipt = orderReceipt ?? registration;
    const isAdmin = profile.role === 'ADMIN' || profile.role === 'SUPERADMIN';
    if (!receipt?.stored || (receipt.ownerId !== profile.id && !isAdmin)) return notFound();

    const objectName = receiptObjectName(receipt.stored);
    if (!objectName) return notFound();

    const { data, error } = await createAdminClient().storage.from('receipts').download(objectName);
    if (error || !data) {
      logger.error({ error: error?.message, id }, 'Failed to read receipt image');
      return notFound();
    }

    return new Response(data.stream(), {
      headers: {
        'Content-Type': /^image\/(png|jpeg|webp)$/.test(data.type) ? data.type : 'application/octet-stream',
        'Content-Disposition': 'inline',
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (error) {
    logger.error({ error: error instanceof Error ? error.message : error, id }, 'Failed to serve receipt');
    return new Response('The receipt could not be loaded.', { status: 500, headers: { 'Cache-Control': 'no-store' } });
  }
}
