'use client';

import React, { useActionState, useState } from 'react';
import Link from 'next/link';
import { BrandLockup } from '@/components/brand/brand-lockup';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { resetPasswordAction, verifyRecoveryOtpAction, ActionState } from '@/app/actions/auth';
import { OtpVerificationCard } from '@/components/domain/auth/otp-verification-card';
import { ArrowLeft, Key, WarningCircle } from '@phosphor-icons/react/dist/ssr';
import { motion } from 'motion/react';

const initialState: ActionState = {
  success: false,
};

export default function ResetPasswordPage() {
  const [state, formAction, isPending] = useActionState(resetPasswordAction, initialState);
  const [stepDismissed, setStepDismissed] = useState(false);

  const showOtpStep = !stepDismissed && Boolean(state?.pendingEmail);

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-cream">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md space-y-6"
      >
        <div className="text-center space-y-3">
          <BrandLockup className="text-[1.375rem]" logoClassName="h-16 sm:h-20" />
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight text-[#2c3324] dark:text-[#fefcf1]">
              Reset Password
            </h1>
            <p className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98]">
              {showOtpStep
                ? 'Enter the 6-digit recovery code from your email to continue.'
                : 'Enter your registered email address to receive a 6-digit recovery code.'}
            </p>
          </div>
        </div>

        {showOtpStep && state?.pendingEmail ? (
          <OtpVerificationCard
            email={state.pendingEmail}
            purpose="recovery"
            action={verifyRecoveryOtpAction}
            initialMessage={state.message}
            onBack={() => setStepDismissed(true)}
          />
        ) : (
          <Card className="border-[#e6e1d4] dark:border-[#2c3428] shadow-xl rounded-3xl bg-white dark:bg-[#161b15]">
            <form onSubmit={() => setStepDismissed(false)} action={formAction}>
              <CardHeader className="space-y-1.5 pb-4">
                <CardTitle className="text-2xl text-[#2c3324] dark:text-[#fefcf1]">
                  Send Recovery Code
                </CardTitle>
                <CardDescription className="text-xs text-[#555b4e] dark:text-[#a3ab98]">
                  We&apos;ll send a one-time 6-digit code to your inbox—works on any device or browser.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {state?.error && (
                  <div className="p-3.5 rounded-2xl bg-[#fdf2f2] dark:bg-[#2d1815] border border-[#f5c6cb] dark:border-[#4d201b] text-[#c0392b] dark:text-[#ef5350] text-xs flex items-center gap-2.5 shadow-xs">
                    <WarningCircle weight="fill" className="h-4 w-4 shrink-0" />
                    <span>{state.error}</span>
                  </div>
                )}

                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="you@ecclesia.ph"
                  required
                  autoComplete="email"
                />
              </CardContent>

              <CardFooter className="flex flex-col gap-4 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  isLoading={isPending}
                >
                  <Key weight="bold" className="h-4 w-4" />
                  <span>Send 6-Digit Code</span>
                </Button>

                <div className="text-center pt-1">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 text-xs text-[#555b4e] dark:text-[#a3ab98] hover:text-[#2c3324] dark:hover:text-[#fefcf1] font-medium"
                  >
                    <ArrowLeft weight="bold" className="h-3.5 w-3.5" />
                    <span>Back to Sign In</span>
                  </Link>
                </div>
              </CardFooter>
            </form>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
