import { test } from 'node:test';
import assert from 'node:assert/strict';
import { receiptObjectName } from '../lib/receipts';

test('receiptObjectName reads stored paths and older public URLs', () => {
  assert.equal(receiptObjectName('receipts/receipt-a-1.jpg'), 'receipt-a-1.jpg');
  assert.equal(
    receiptObjectName('https://x.supabase.co/storage/v1/object/public/receipts/receipt-a-1.jpg?t=1'),
    'receipt-a-1.jpg'
  );
});

test('receiptObjectName rejects anything outside the receipts bucket', () => {
  for (const bad of [
    '',
    'receipts/',
    'receipts/../merch/a.jpg',
    'receipts/a/b.jpg',
    'receipts/..%2Fa.jpg',
    '/uploads/receipts/a.jpg',
    'data:image/png;base64,AAAA',
    'https://x.supabase.co/storage/v1/object/public/merch/a.jpg',
    'https://x.supabase.co/storage/v1/object/public/receipts/../merch/a.jpg',
  ]) {
    assert.equal(receiptObjectName(bad), null, bad);
  }
});
