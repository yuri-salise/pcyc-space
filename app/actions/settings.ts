'use server';

import { db } from '@/lib/db';
import { siteSettings } from '@/lib/db/schema/settings';
import { youthCountSettingSchema } from '@/lib/validators';
import { verifyCurrentUserRole } from '@/lib/db/queries/users';
import { revalidatePath } from 'next/cache';
import { CACHE_TAGS, invalidateCacheTag } from '@/lib/db/queries/cached';
import { logger } from '@/lib/logger';

export interface SettingsActionState {
  success: boolean;
  error?: string;
  message?: string;
}

export async function updateYouthCountAction(
  _prevState: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  try {
    const { profile } = await verifyCurrentUserRole(['ADMIN', 'SUPERADMIN']);
    if (!profile) {
      logger.warn('Unauthorized attempt to update youth count setting');
      return { success: false, error: 'Please sign in as an admin.' };
    }

    const rawCount = Number(formData.get('count'));
    const parsed = youthCountSettingSchema.safeParse({ count: rawCount });

    if (!parsed.success) {
      logger.warn({ errors: parsed.error.format() }, 'Invalid youth count setting update');
      return { success: false, error: 'Enter a whole number of 1 or more.' };
    }

    try {
      await db
        .insert(siteSettings)
        .values({
          key: 'youth_and_friends_count',
          value: parsed.data.count.toString(),
          description: 'Number of youth & friends displayed on Home Page',
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: siteSettings.key,
          set: {
            value: parsed.data.count.toString(),
            updatedAt: new Date(),
          },
        });

      logger.info({ count: parsed.data.count }, 'Youth & Friends count setting updated');
    } catch (error: any) {
      logger.error({ error: error?.message }, 'Failed to update youth count setting in database');
      return { success: false, error: 'The number was not saved. Please try again.' };
    }

    try {
      invalidateCacheTag(CACHE_TAGS.settings, CACHE_TAGS.youthCount);
      revalidatePath('/');
      revalidatePath('/admin/settings');
    } catch (cacheErr: any) {
      logger.warn({ error: cacheErr?.message }, 'Cache revalidation warning');
    }

    return { success: true, message: 'Saved. The home page now shows the new number.' };
  } catch (err: any) {
    if (
      err?.digest === 'DYNAMIC_SERVER_USAGE' ||
      err?.message?.includes('DYNAMIC_SERVER_USAGE') ||
      err?.digest?.startsWith('NEXT_') ||
      err?.message === 'NEXT_REDIRECT'
    ) {
      throw err;
    }
    logger.error({ error: err?.message || err }, 'Unhandled error in updateYouthCountAction');
    return { success: false, error: 'The number was not saved. Please try again.' };
  }
}

export async function updatePaymentSettingsAction(
  prevState: any,
  formData: FormData
) {
  try {
    const { profile } = await verifyCurrentUserRole(['ADMIN', 'SUPERADMIN']);
    if (!profile) {
      return { success: false, error: 'Unauthorized' };
    }

    const platform = formData.get('platform') as string;
    const accountName = formData.get('accountName') as string;
    const accountNumber = formData.get('accountNumber') as string;
    
    if (!platform || !accountName || !accountNumber) {
      return { success: false, error: 'All text fields are required.' };
    }

    // Handle QR code upload
    const { saveUploadedImage } = await import('@/lib/storage');
    let qrUrl = formData.get('existingQr') as string | null;
    const qrFile = formData.get('qrCodeFile') as File | null;
    
    if (qrFile && typeof qrFile === 'object' && qrFile.size > 0) {
      const uploadResult = await saveUploadedImage(qrFile, 'settings', 'payment-qr');
      if (!uploadResult.success) {
        return { success: false, error: uploadResult.error || 'Failed to upload QR.' };
      }
      qrUrl = uploadResult.url!;
    }

    // Save to siteSettings table
    const settingsToSave = [
      { key: 'payment_platform', value: platform, description: 'Payment Provider Name' },
      { key: 'payment_account_name', value: accountName, description: 'Payment Account Name' },
      { key: 'payment_account_number', value: accountNumber, description: 'Payment Account Number' },
    ];
    
    if (qrUrl) {
      settingsToSave.push({ key: 'payment_qr_url', value: qrUrl, description: 'Payment QR Code URL' });
    }

    await db.transaction(async (tx) => {
      for (const setting of settingsToSave) {
      await tx
        .insert(siteSettings)
        .values({
          key: setting.key,
          value: setting.value,
          description: setting.description,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: siteSettings.key,
          set: {
            value: setting.value,
            updatedAt: new Date(),
          },
        });
      }
    });

    invalidateCacheTag(CACHE_TAGS.settings);
    revalidatePath('/admin/settings');
    revalidatePath('/merch');
    revalidatePath('/orders');
    
    return { success: true, message: 'Saved. Members now see these payment details.' };
  } catch (err: any) {
    logger.error({ error: err?.message || err }, 'Unhandled error in updatePaymentSettingsAction');
    return { success: false, error: 'Unexpected error occurred.' };
  }
}
