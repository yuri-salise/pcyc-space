'use client';

import React, { useActionState, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { resendOtpAction, type ActionState } from '@/app/actions/auth';
import { springs } from '@/lib/motion';
import {
  ArrowClockwise,
  ArrowLeft,
  CheckCircle,
  EnvelopeSimpleOpen,
  ShieldCheck,
  WarningCircle,
} from '@phosphor-icons/react/dist/ssr';
import { motion } from 'motion/react';

interface OtpVerificationCardProps {
  email: string;
  purpose: 'signup' | 'recovery';
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  initialMessage?: string;
  redirectTo?: string;
  initialCooldown?: number;
  onBack?: () => void;
}

export function OtpVerificationCard({
  email,
  purpose,
  action,
  initialMessage,
  redirectTo,
  initialCooldown = 30,
  onBack,
}: OtpVerificationCardProps) {
  const [state, formAction, isPending] = useActionState(action, {
    success: false,
    pendingEmail: email,
  });
  const [code, setCode] = useState('');
  const [cooldown, setCooldown] = useState(initialCooldown);
  const [isResending, setIsResending] = useState(false);
  const [resendFeedback, setResendFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleResend = async () => {
    if (cooldown > 0 || isResending) return;
    setIsResending(true);
    setResendFeedback(null);
    try {
      const res = await resendOtpAction(email, purpose);
      if (res.success) {
        setCooldown(60);
        setCode('');
        setResendFeedback({
          type: 'ok',
          text: res.message || `Sent a fresh 6-digit code to ${email}.`,
        });
      } else {
        setResendFeedback({
          type: 'err',
          text: res.error || 'Could not resend the code yet. Please wait a moment.',
        });
      }
    } finally {
      setIsResending(false);
    }
  };

  const activeError = state?.error || (resendFeedback?.type === 'err' ? resendFeedback.text : null);
  const activeNotice =
    resendFeedback?.type === 'ok'
      ? resendFeedback.text
      : !activeError
      ? initialMessage
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -8 }}
      transition={springs.default}
    >
      <Card className="border-[#e6e1d4] dark:border-[#2c3428] shadow-xl rounded-3xl bg-white dark:bg-[#161b15]">
        <form action={formAction}>
          <input type="hidden" name="email" value={email} />
          {redirectTo && <input type="hidden" name="redirectTo" value={redirectTo} />}

          <CardHeader className="space-y-2 pb-4 text-center">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-[#f5f2e9] dark:bg-[#22291e] border border-[#e6e1d4] dark:border-[#2c3428] flex items-center justify-center text-[#775a26] dark:text-[#e0a861]">
              <EnvelopeSimpleOpen weight="duotone" className="h-6 w-6" />
            </div>
            <CardTitle className="text-2xl tracking-tight text-[#2c3324] dark:text-[#fefcf1]">
              Enter your 6-digit code
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98] leading-relaxed">
              {purpose === 'signup'
                ? 'Type the 6-digit verification code sent to '
                : 'Type the 6-digit recovery code sent to '}
              <span className="font-semibold text-[#2c3324] dark:text-[#fefcf1] break-all">{email}</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {activeError && (
              <div className="p-3.5 rounded-2xl bg-[#fdf2f2] dark:bg-[#2d1815] border border-[#f5c6cb] dark:border-[#4d201b] text-[#c0392b] dark:text-[#ef5350] text-xs flex items-center gap-2.5 shadow-xs">
                <WarningCircle weight="fill" className="h-4 w-4 shrink-0" />
                <span className="leading-relaxed">{activeError}</span>
              </div>
            )}

            {activeNotice && (
              <div className="p-3.5 rounded-2xl bg-[#f5f2e9] dark:bg-[#1d241a] border border-[#e6e1d4] dark:border-[#2c3428] text-[#2c3324] dark:text-[#e6e1d4] text-xs flex items-center gap-2.5">
                <CheckCircle weight="fill" className="h-4 w-4 shrink-0 text-[#2e7d32] dark:text-[#66bb6a]" />
                <span className="leading-relaxed">{activeNotice}</span>
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="otp-token"
                className="block text-xs font-semibold uppercase tracking-wider text-center text-[#555b4e] dark:text-[#a3ab98]"
              >
                6-Digit Verification Code
              </label>
              <input
                id="otp-token"
                name="token"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                placeholder="000000"
                required
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="flex h-14 w-full rounded-2xl border border-[#e6e1d4] dark:border-[#2c3428] bg-[#fefcf1]/80 dark:bg-[#0f130e] px-4 text-center font-mono text-2xl sm:text-3xl font-semibold tabular-nums tracking-[0.5em] indent-[0.5em] text-[#2c3324] dark:text-[#fefcf1] placeholder:text-[#c5ccc0] dark:placeholder:text-[#333c2e] transition-colors focus:border-[#e0a861] dark:focus:border-[#e0a861] focus:bg-white dark:focus:bg-[#191f17] focus:outline-none focus:ring-2 focus:ring-[#e0a861]/25"
              />
              <p className="text-[11px] text-center text-[#6b7261] dark:text-[#8c9481]">
                Check your spam or promotions folder if it hasn&apos;t arrived within a minute.
              </p>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 pt-2">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isPending}
              disabled={code.length !== 6 || isPending}
              className="w-full"
            >
              <ShieldCheck weight="bold" className="h-4 w-4" />
              <span>{purpose === 'signup' ? 'Confirm Account' : 'Verify & Reset Password'}</span>
            </Button>

            <div className="flex items-center justify-between w-full pt-1 text-xs">
              {onBack ? (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-1.5 text-[#555b4e] dark:text-[#a3ab98] hover:text-[#2c3324] dark:hover:text-[#fefcf1] font-medium cursor-pointer active:scale-[0.97] transition-transform"
                >
                  <ArrowLeft weight="bold" className="h-3.5 w-3.5" />
                  <span>Change email</span>
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0 || isResending}
                className="inline-flex items-center gap-1.5 font-semibold text-[#775a26] dark:text-[#e2c08d] hover:underline disabled:opacity-50 disabled:no-underline disabled:cursor-not-allowed cursor-pointer active:scale-[0.97] transition-transform tabular-nums"
              >
                <ArrowClockwise weight="bold" className={`h-3.5 w-3.5 ${isResending ? 'animate-spin' : ''}`} />
                <span>
                  {isResending
                    ? 'Sending...'
                    : cooldown > 0
                    ? `Resend code (${cooldown}s)`
                    : 'Resend code'}
                </span>
              </button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </motion.div>
  );
}
