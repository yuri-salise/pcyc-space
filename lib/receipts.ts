const PUBLIC_MARKER = '/storage/v1/object/public/receipts/';
const STORED_PREFIX = 'receipts/';

/** Where the app shows a receipt. The id is an order receipt or an event registration. */
export function receiptHref(id: string): string {
  return `/api/receipts/${id}`;
}

/** File name inside the receipts bucket, from a stored path or an older public URL. */
export function receiptObjectName(stored: string): string | null {
  const at = stored.indexOf(PUBLIC_MARKER);
  const name =
    at >= 0
      ? stored.slice(at + PUBLIC_MARKER.length).split('?')[0]
      : stored.startsWith(STORED_PREFIX)
        ? stored.slice(STORED_PREFIX.length)
        : '';
  return /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) ? name : null;
}
