'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@supabase/ssr';
import { BrandLockup } from '@/components/brand/brand-lockup';
import { Button, buttonClass } from '@/components/ui/button';
import { PasswordInput } from '@/components/ui/password-input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Key, ShieldCheck, WarningCircle } from '@phosphor-icons/react/dist/ssr';
import { motion } from 'motion/react';

export default function UpdatePasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [supabase] = useState(() =>
    createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  );

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) {
        router.replace('/reset-password');
      }
    };
    checkSession();
  }, [supabase, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        setSuccess(true);
        setTimeout(() => {
          router.push('/portal');
        }, 2500);
      }
    } catch {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
              Set New Password
            </h1>
            <p className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98]">
              Choose a strong new password for your PCYC Space account.
            </p>
          </div>
        </div>

        {success ? (
          <Card className="border-[#e6e1d4] dark:border-[#2c3428] shadow-xl rounded-3xl bg-white dark:bg-[#161b15] p-8 text-center space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-[#e8f5e9] dark:bg-[#152015] text-[#2e7d32] dark:text-[#66bb6a] mx-auto flex items-center justify-center">
              <CheckCircle weight="fill" className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-[#2c3324] dark:text-[#fefcf1]">
              Password Updated!
            </h2>
            <p className="text-xs sm:text-sm text-[#4a5143] dark:text-[#a3ab98] leading-relaxed">
              Your password has been changed. Redirecting you to your member portal...
            </p>
            <div className="pt-2">
              <Link href="/portal" className={buttonClass({ variant: 'outline', size: 'md', className: 'w-full' })}>
                Go to Portal Now
              </Link>
            </div>
          </Card>
        ) : (
          <Card className="border-[#e6e1d4] dark:border-[#2c3428] shadow-xl rounded-3xl bg-white dark:bg-[#161b15]">
            <form onSubmit={handleSubmit}>
              <CardHeader className="space-y-1.5 pb-4">
                <CardTitle className="text-2xl flex items-center gap-2 text-[#2c3324] dark:text-[#fefcf1]">
                  <ShieldCheck weight="duotone" className="h-6 w-6 text-[#e0a861]" />
                  Create New Password
                </CardTitle>
                <CardDescription className="text-xs text-[#555b4e] dark:text-[#a3ab98]">
                  Your new password must be at least 8 characters long.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {error && (
                  <div className="p-3.5 rounded-2xl bg-[#fdf2f2] dark:bg-[#2d1815] border border-[#f5c6cb] dark:border-[#4d201b] text-[#c0392b] dark:text-[#ef5350] text-xs flex items-center gap-2.5 shadow-xs">
                    <WarningCircle weight="fill" className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <PasswordInput
                  label="New Password"
                  name="password"
                  placeholder="Enter new password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                />

                <PasswordInput
                  label="Confirm New Password"
                  name="confirmPassword"
                  placeholder="Confirm new password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </CardContent>

              <CardFooter className="flex flex-col gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  isLoading={isLoading}
                >
                  <Key weight="bold" className="h-4 w-4" />
                  <span>Update Password</span>
                </Button>
              </CardFooter>
            </form>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
