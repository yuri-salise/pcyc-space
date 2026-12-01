import { getCachedPaymentSettings, getCachedYouthAndFriendsCount } from '@/lib/db/queries/cached';
import { AdminPageHeader } from '../admin-page-header';
import { AdminPaymentSettings } from '../admin-payment-settings';
import { YouthCountForm } from './youth-count-form';

export const metadata = { title: 'Settings' };

export default async function AdminSettingsPage() {
  const [payment, youthCount] = await Promise.all([getCachedPaymentSettings(), getCachedYouthAndFriendsCount()]);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Settings"
        description="Details that appear across the website. Changes show to visitors as soon as you save."
      />
      <AdminPaymentSettings
        initialPlatform={payment.platform}
        initialAccountName={payment.accountName}
        initialAccountNumber={payment.accountNumber}
        initialQrUrl={payment.qrUrl}
      />
      <YouthCountForm initialCount={youthCount} />
    </div>
  );
}
