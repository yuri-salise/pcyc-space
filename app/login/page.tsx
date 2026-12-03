'use client';

import React, { useActionState, Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { BrandLockup } from '@/components/brand/brand-lockup';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { loginAction, verifyEmailOtpAction, ActionState } from '@/app/actions/auth';
import { OtpVerificationCard } from '@/components/domain/auth/otp-verification-card';
import { SignIn, WarningCircle, CircleNotch, ArrowClockwise } from '@phosphor-icons/react/dist/ssr';
import { motion } from 'motion/react';

const initialState: ActionState = {
  success: false,
};

function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);
  const [stepDismissed, setStepDismissed] = useState(false);
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') || searchParams.get('redirect') || '';
  const errorParam = searchParams.get('error');

  const [urlError, setUrlError] = useState<string | null>(null);

  useEffect(() => {
    // 1. Check query parameter error
    if (errorParam === 'auth_callback_failed') {
      setUrlError('That verification session is invalid or has expired. Sign in or request a new 6-digit code.');
    } else if (errorParam === 'auth_network_failure') {
      setUrlError('Unable to connect to the authentication server. Please try again.');
    }

    // 2. Check window.location.hash for Supabase auth error fragments (e.g. #error_code=otp_expired)
    if (typeof window !== 'undefined' && window.location.hash) {
      try {
        const hash = window.location.hash.startsWith('#')
          ? window.location.hash.substring(1)
          : window.location.hash;
        const params = new URLSearchParams(hash);
        const errorCode = params.get('error_code');
        const errorDesc = params.get('error_description');

        if (errorCode === 'otp_expired') {
          setUrlError('That verification code has expired. Please request a new 6-digit code.');
        } else if (errorDesc) {
          setUrlError(decodeURIComponent(errorDesc.replace(/\+/g, ' ')));
        }
      } catch {
        // Ignore hash parsing errors
      }
    }
  }, [errorParam]);

  if (!stepDismissed && state?.pendingEmail) {
    return (
      <OtpVerificationCard
        email={state.pendingEmail}
        purpose="signup"
        action={verifyEmailOtpAction}
        initialMessage={state.message}
        redirectTo={redirectTo}
        onBack={() => setStepDismissed(true)}
      />
    );
  }

  const activeError = state?.error || urlError;

  return (
    <Card className="border-[#e6e1d4] dark:border-[#2c3428] shadow-xl rounded-3xl bg-white dark:bg-[#161b15]">
      <form onSubmit={() => setStepDismissed(false)} action={formAction}>
        {redirectTo && <input type="hidden" name="redirectTo" value={redirectTo} />}

        <CardHeader className="space-y-1.5 pb-4">
          <CardTitle className="text-2xl text-[#2c3324] dark:text-[#fefcf1]">
            Sign In
          </CardTitle>
          <CardDescription className="text-xs text-[#555b4e] dark:text-[#a3ab98]">
            Enter your credentials to access your PCYC account.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {activeError && (
            <div className="p-3.5 rounded-2xl bg-[#fdf2f2] dark:bg-[#2d1815] border border-[#f5c6cb] dark:border-[#4d201b] text-[#c0392b] dark:text-[#ef5350] text-xs flex flex-col gap-2 shadow-xs">
              <div className="flex items-center gap-2.5">
                <WarningCircle weight="fill" className="h-4 w-4 shrink-0" />
                <span className="font-medium leading-relaxed">{activeError}</span>
              </div>
              {urlError && (
                <div className="pt-1">
                  <Link
                    href="/reset-password"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#c0392b] dark:text-[#ef5350] hover:underline"
                  >
                    <ArrowClockwise weight="bold" className="h-3.5 w-3.5" />
                    <span>Request New 6-Digit Code &rarr;</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@ecclesia.ph"
            required
            autoComplete="email"
            error={state?.fieldErrors?.email?.[0]}
          />

          <div className="space-y-1">
            <PasswordInput
              label="Password"
              name="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
              error={state?.fieldErrors?.password?.[0]}
            />
            <div className="flex justify-end pt-1">
              <Link
                href="/reset-password"
                className="text-xs text-[#775a26] dark:text-[#e2c08d] hover:underline font-medium"
              >
                Forgot password?
              </Link>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4 pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full gap-2 rounded-2xl shadow-md bg-[#2c3324] text-[#fefcf1] hover:bg-[#3a4432] dark:bg-[#e0a861] dark:text-[#0f130e] dark:hover:bg-[#b98a4c]"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <CircleNotch weight="bold" className="h-4 w-4 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <SignIn weight="bold" className="h-4 w-4" />
                <span>Sign In to PCYC Space</span>
              </>
            )}
          </Button>

          <div className="text-center text-xs text-[#555b4e] dark:text-[#a3ab98] pt-1 space-y-1.5">
            <div>
              Don&apos;t have an account yet?{' '}
              <Link
                href="/register"
                className="text-[#775a26] dark:text-[#e2c08d] font-semibold hover:underline"
              >
                Join PCYC here
              </Link>
            </div>
            <div>
              Need to confirm your email?{' '}
              <Link
                href="/verify-email"
                className="text-[#775a26] dark:text-[#e2c08d] font-semibold hover:underline"
              >
                Verify with a 6-digit code
              </Link>
            </div>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-cream">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md space-y-6"
      >
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <BrandLockup className="text-[1.375rem]" logoClassName="h-16 sm:h-20" />
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold text-[#2c3324] dark:text-[#fefcf1]">
              Welcome to PCYC Space
            </h1>
            <p className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98]">
              Sign in to manage event registrations, orders, and ecclesia profile.
            </p>
          </div>
        </div>

        <Suspense fallback={<div className="h-64 rounded-3xl bg-white dark:bg-[#161b15] animate-pulse" />}>
          <LoginForm />
        </Suspense>
      </motion.div>
    </div>
  );
}
