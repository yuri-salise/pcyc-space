'use client';

import React, { Suspense, useActionState, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BrandLockup } from '@/components/brand/brand-lockup';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { requestSignupOtpAction, verifyEmailOtpAction, type ActionState } from '@/app/actions/auth';
import { OtpVerificationCard } from '@/components/domain/auth/otp-verification-card';
import { springs } from '@/lib/motion';
import {
  ArrowLeft,
  EnvelopeSimple,
  Key,
  ShieldCheck,
  WarningCircle,
} from '@phosphor-icons/react/dist/ssr';
import { motion } from 'motion/react';

const initialState: ActionState = {
  success: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get('email')?.trim() || '';

  const [state, formAction, isPending] = useActionState(requestSignupOtpAction, initialState);
  const [email, setEmail] = useState(initialEmail);
  const [stepDismissed, setStepDismissed] = useState(false);
  const [manualEmail, setManualEmail] = useState<string | null>(null);
  const [manualError, setManualError] = useState<string | null>(null);

  const activeEmail = manualEmail || (!stepDismissed ? state?.pendingEmail : undefined);
  const showOtpStep = Boolean(activeEmail);

  const handleEnterExistingCode = () => {
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setManualError('Please enter your registered email address first.');
      return;
    }
    setManualError(null);
    setManualEmail(trimmed);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springs.default}
      className="w-full max-w-md space-y-6"
    >
      <div className="text-center space-y-3">
        <BrandLockup className="text-[1.375rem]" logoClassName="h-16 sm:h-20" />
        <div className="space-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-[#2c3324] dark:text-[#fefcf1]">
            Verify Your Account
          </h1>
          <p className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98]">
            {showOtpStep
              ? 'Enter the verification code sent to your inbox.'
              : 'Request a fresh verification code or enter one you already received to confirm your account.'}
          </p>
        </div>
      </div>

      {showOtpStep && activeEmail ? (
        <OtpVerificationCard
          email={activeEmail}
          purpose="signup"
          action={verifyEmailOtpAction}
          initialMessage={
            manualEmail
              ? 'Enter the verification code from your inbox.'
              : state?.message
          }
          initialCooldown={manualEmail ? 0 : 30}
          onBack={() => {
            setManualEmail(null);
            setStepDismissed(true);
          }}
        />
      ) : (
        <Card className="border-[#e6e1d4] dark:border-[#2c3428] shadow-xl rounded-3xl bg-white dark:bg-[#161b15]">
          <form
            onSubmit={() => {
              setManualEmail(null);
              setManualError(null);
              setStepDismissed(false);
            }}
            action={formAction}
          >
            <CardHeader className="space-y-1.5 pb-4">
              <CardTitle className="text-2xl flex items-center gap-2 text-[#2c3324] dark:text-[#fefcf1]">
                <EnvelopeSimple weight="duotone" className="h-6 w-6 text-[#e0a861]" />
                Confirm Your Email
              </CardTitle>
              <CardDescription className="text-xs text-[#555b4e] dark:text-[#a3ab98]">
                Registered earlier and couldn&apos;t confirm? Enter your email to get a new verification code—works on any device or browser.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {(manualError || state?.error) && (
                <div className="p-3.5 rounded-2xl bg-[#fdf2f2] dark:bg-[#2d1815] border border-[#f5c6cb] dark:border-[#4d201b] text-[#c0392b] dark:text-[#ef5350] text-xs flex items-center gap-2.5 shadow-xs">
                  <WarningCircle weight="fill" className="h-4 w-4 shrink-0" />
                  <span>{manualError || state?.error}</span>
                </div>
              )}

              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@ecclesia.ph"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (manualError) setManualError(null);
                }}
              />
            </CardContent>

            <CardFooter className="flex flex-col gap-3 pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isPending}
              >
                <Key weight="bold" className="h-4 w-4" />
                <span>Send New Verification Code</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                className="w-full"
                disabled={isPending}
                onClick={handleEnterExistingCode}
              >
                <ShieldCheck weight="bold" className="h-4 w-4" />
                <span>I already have a verification code</span>
              </Button>

              <div className="flex items-center justify-between w-full pt-2 text-xs">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 text-[#555b4e] dark:text-[#a3ab98] hover:text-[#2c3324] dark:hover:text-[#fefcf1] font-medium"
                >
                  <ArrowLeft weight="bold" className="h-3.5 w-3.5" />
                  <span>Back to Sign In</span>
                </Link>

                <Link
                  href="/register"
                  className="text-[#775a26] dark:text-[#e2c08d] font-semibold hover:underline"
                >
                  Create an account
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      )}
    </motion.div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-cream">
      <Suspense fallback={<div className="w-full max-w-md h-80 rounded-3xl bg-white dark:bg-[#161b15] animate-pulse" />}>
        <VerifyEmailContent />
      </Suspense>
    </div>
  );
}
