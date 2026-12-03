import React from 'react';
import { BrandLockup } from '@/components/brand/brand-lockup';
import { RegisterForm } from '@/components/domain/auth/register-form';
import { getCachedDisplayedEcclesias } from '@/lib/db/queries/cached';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Register Member Account',
  description: 'Join the Philippine Christadelphian Youth Circle community platform.',
};

export default async function RegisterPage() {
  const displayedEcclesias = await getCachedDisplayedEcclesias();

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-cream">
      <div className="w-full max-w-lg space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <BrandLockup className="text-[1.375rem]" logoClassName="h-16 sm:h-20" />
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#2c3324] dark:text-[#fefcf1]">
            Join PCYC Fellowship
          </h1>
          <p className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98]">
            Create your account to register for camps, study circles, and stay connected.
          </p>
        </div>

        {/* Dynamic Registration Form with live DB ecclesias */}
        <RegisterForm ecclesias={displayedEcclesias} />
      </div>
    </div>
  );
}
