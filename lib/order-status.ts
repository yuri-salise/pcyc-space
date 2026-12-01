import type { OrderStatus } from '@/lib/db/schema/orders';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING_PAYMENT: 'Not paid yet',
  VERIFICATION_QUEUED: 'Receipt to check',
  PAID: 'Paid',
  PREPARING: 'Being prepared',
  SHIPPED: 'On the way',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

/** Same rule as the "waiting" number in the admin menu, so the tab and the badge agree. */
export function isWaiting(status: OrderStatus): boolean {
  return status === 'PENDING_PAYMENT' || status === 'VERIFICATION_QUEUED';
}
