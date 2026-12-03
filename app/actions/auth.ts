'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createOtpAuthClient, createServerSupabaseClient } from '@/lib/supabase/server';
import { db } from '@/lib/db';
import { profiles } from '@/lib/db/schema/users';
import { notifications } from '@/lib/db/schema/notifications';
import { and, eq } from 'drizzle-orm';
import {
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  verifyOtpSchema,
} from '@/lib/validators';
import { logger } from '@/lib/logger';
import { dispatchNotification } from '@/lib/notifications/dispatcher';
import { renderWelcomeEmail } from '@/lib/email/templates/welcome';

/**
 * State object returned by authentication server actions.
 */
export interface ActionState {
  /** Indicates if the operation was successful. */
  success?: boolean;
  /** A general error message if the operation failed. */
  error?: string;
  /** Field-specific validation errors. */
  fieldErrors?: Record<string, string[]>;
  /** A success message or general information. */
  message?: string;
  /** Email address awaiting 6-digit OTP verification. */
  pendingEmail?: string;
}

function errMsg(err: unknown): unknown {
  return err instanceof Error ? err.message : err;
}

function sanitizeRedirectPath(raw: FormDataEntryValue | null): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return null;
  return trimmed;
}

async function resolveDestinationForUser(userId?: string, redirectTo?: string | null): Promise<string> {
  if (userId) {
    try {
      const userProfile = await db
        .select({ role: profiles.role })
        .from(profiles)
        .where(eq(profiles.id, userId))
        .limit(1);

      if (userProfile[0]?.role === 'ADMIN' || userProfile[0]?.role === 'SUPERADMIN') {
        return redirectTo && redirectTo.startsWith('/admin') ? redirectTo : '/admin';
      }
    } catch (e) {
      logger.error({ error: e }, 'Error checking role during auth routing');
    }
  }

  if (redirectTo && !redirectTo.startsWith('/admin')) {
    return redirectTo;
  }
  return '/portal';
}

async function sendWelcomeOnce(userId: string): Promise<void> {
  try {
    const existingWelcome = await db
      .select({ id: notifications.id })
      .from(notifications)
      .where(and(eq(notifications.userId, userId), eq(notifications.type, 'ACCOUNT')))
      .limit(1);

    if (existingWelcome.length > 0) return;

    const profileRows = await db
      .select({
        firstName: profiles.firstName,
        lastName: profiles.lastName,
        designation: profiles.designation,
        ecclesia: profiles.ecclesia,
        email: profiles.email,
      })
      .from(profiles)
      .where(eq(profiles.id, userId))
      .limit(1);

    const profile = profileRows[0];
    if (!profile) return;

    await dispatchNotification({
      userId,
      type: 'ACCOUNT',
      title: 'Welcome to PCYC Space! 🎉',
      message: 'Your account is ready. Explore upcoming gatherings, camps, and merchandise.',
      linkUrl: '/portal',
      email: {
        to: profile.email,
        subject: 'Welcome to PCYC Space!',
        html: renderWelcomeEmail({
          name: `${profile.firstName} ${profile.lastName}`,
          designation: profile.designation,
          ecclesia: profile.ecclesia || undefined,
          email: profile.email,
        }),
      },
    });
  } catch (err) {
    logger.error({ error: err, userId }, 'Failed to dispatch welcome notification after confirmation');
  }
}

/**
 * Authenticates a user using Supabase email and password credentials.
 * If the user registered previously and has not yet confirmed their email,
 * dispatches a fresh 6-digit code and prompts them to verify right away.
 */
export async function loginAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get('email');
  const password = formData.get('password');
  const redirectTo = sanitizeRedirectPath(formData.get('redirectTo'));

  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return {
      success: false,
      error: 'Invalid email or password format.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  let authData, error;
  try {
    const supabase = await createServerSupabaseClient();
    const result = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    authData = result.data;
    error = result.error;

    if (error && (error.code === 'email_not_confirmed' || /email not confirmed/i.test(error.message))) {
      await createOtpAuthClient().auth.resend({ type: 'signup', email: parsed.data.email }).catch(() => {});
      return {
        success: false,
        pendingEmail: parsed.data.email,
        message: `Your email isn't confirmed yet. We sent a verification code to ${parsed.data.email}—enter it below to finish signing in.`,
      };
    }
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, error: errMsg(err) }, 'Network error during login');
    return {
      success: false,
      error: 'Unable to connect to authentication service. Please try again.',
    };
  }

  if (error) {
    logger.warn({ email: parsed.data.email, error: error.message }, 'Failed login attempt');
    return {
      success: false,
      error: error.message,
    };
  }

  const destination = await resolveDestinationForUser(authData?.user?.id, redirectTo);
  revalidatePath('/', 'layout');
  redirect(destination);
}

/**
 * Registers a new PCYC Member account and triggers a 6-digit confirmation code email.
 */
export async function registerAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawData = {
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
    firstName: formData.get('firstName'),
    middleName: formData.get('middleName') || undefined,
    lastName: formData.get('lastName'),
    designation: formData.get('designation'),
    baptismDate: formData.get('baptismDate') || undefined,
    ecclesia: formData.get('ecclesia'),
    phoneNumber: formData.get('phoneNumber') || undefined,
  };

  const parsed = registerSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      error: 'Please check the form for errors.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  let authData, authError;
  try {
    const otpClient = createOtpAuthClient();
    const result = await otpClient.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          first_name: parsed.data.firstName,
          last_name: parsed.data.lastName,
          designation: parsed.data.designation,
          ecclesia: parsed.data.ecclesia,
        },
      },
    });
    authData = result.data;
    authError = result.error;
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, error: errMsg(err) }, 'Network error during signup');
    return {
      success: false,
      error: 'Unable to connect to authentication service. Please try again.',
    };
  }

  if (authError) {
    logger.warn({ email: parsed.data.email, error: authError.message }, 'Supabase auth signup error');
    return {
      success: false,
      error: authError.message,
    };
  }

  if (authData.user?.identities && authData.user.identities.length === 0) {
    return {
      success: false,
      error: 'An account with this email already exists. Please sign in or reset your password.',
    };
  }

  if (authData.user) {
    try {
      await db
        .insert(profiles)
        .values({
          id: authData.user.id,
          email: parsed.data.email,
          firstName: parsed.data.firstName,
          middleName: parsed.data.middleName || null,
          lastName: parsed.data.lastName,
          designation: parsed.data.designation,
          baptismDate: parsed.data.baptismDate || null,
          ecclesia: parsed.data.ecclesia || null,
          phoneNumber: parsed.data.phoneNumber || null,
          role: 'MEMBER',
        })
        .onConflictDoUpdate({
          target: profiles.id,
          set: {
            firstName: parsed.data.firstName,
            middleName: parsed.data.middleName || null,
            lastName: parsed.data.lastName,
            designation: parsed.data.designation,
            baptismDate: parsed.data.baptismDate || null,
            ecclesia: parsed.data.ecclesia || null,
            phoneNumber: parsed.data.phoneNumber || null,
            updatedAt: new Date(),
          },
        });
      logger.info({ userId: authData.user.id }, 'Profile record upserted during signup');
    } catch (dbErr) {
      logger.error({ error: dbErr }, 'Failed to upsert profile record after auth signup');
    }

    if (authData.session) {
      const supabase = await createServerSupabaseClient();
      await supabase.auth.setSession({
        access_token: authData.session.access_token,
        refresh_token: authData.session.refresh_token,
      });
      await sendWelcomeOnce(authData.user.id);
      revalidatePath('/', 'layout');
      redirect('/portal');
    }
  }

  return {
    success: true,
    pendingEmail: parsed.data.email,
    message: `We sent a verification code to ${parsed.data.email}.`,
  };
}

/**
 * Verifies the 6-digit email OTP after sign-up (or unconfirmed sign-in),
 * activates the session, dispatches the welcome notification, and redirects.
 */
export async function verifyEmailOtpAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = typeof formData.get('email') === 'string' ? (formData.get('email') as string).trim() : '';
  const token = typeof formData.get('token') === 'string' ? (formData.get('token') as string).trim() : '';
  const redirectTo = sanitizeRedirectPath(formData.get('redirectTo'));

  const parsed = verifyOtpSchema.safeParse({ email, token });
  if (!parsed.success) {
    return {
      success: false,
      pendingEmail: email,
      error: parsed.error.flatten().fieldErrors.token?.[0] || 'Please enter the verification code from your email.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  let authData, error;
  try {
    const supabase = await createServerSupabaseClient();
    let result = await supabase.auth.verifyOtp({
      email: parsed.data.email,
      token: parsed.data.token,
      type: 'signup',
    });
    if (result.error) {
      result = await supabase.auth.verifyOtp({
        email: parsed.data.email,
        token: parsed.data.token,
        type: 'email',
      });
    }
    authData = result.data;
    error = result.error;
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, error: errMsg(err) }, 'Network error during signup OTP verification');
    return {
      success: false,
      pendingEmail: parsed.data.email,
      error: 'Unable to connect to authentication service. Please try again.',
    };
  }

  if (error || !authData?.user) {
    logger.warn({ email: parsed.data.email, error: error?.message }, 'Signup OTP verification failed');
    return {
      success: false,
      pendingEmail: parsed.data.email,
      error: 'Invalid or expired verification code. Please check your inbox or request a new code.',
    };
  }

  await sendWelcomeOnce(authData.user.id);
  const destination = await resolveDestinationForUser(authData.user.id, redirectTo);
  revalidatePath('/', 'layout');
  redirect(destination);
}

/**
 * Initiates the password recovery flow via Supabase Auth by sending a 6-digit recovery code.
 */
export async function resetPasswordAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get('email');
  const parsed = resetPasswordSchema.safeParse({ email });

  if (!parsed.success) {
    return {
      success: false,
      error: 'Please provide a valid email address.',
    };
  }

  let error;
  try {
    const otpClient = createOtpAuthClient();
    const result = await otpClient.auth.resetPasswordForEmail(parsed.data.email);
    error = result.error;
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, error: errMsg(err) }, 'Network error during password reset');
    return {
      success: false,
      error: 'Unable to connect to authentication service. Please try again.',
    };
  }

  if (error) {
    logger.warn({ error: error.message }, 'Password reset request failed');
    return {
      success: false,
      error: error.message,
    };
  }

  return {
    success: true,
    pendingEmail: parsed.data.email,
    message: `We sent a recovery code to ${parsed.data.email}.`,
  };
}

/**
 * Verifies the 6-digit password recovery code, establishes a recovery session,
 * and redirects the member to `/reset-password/update` to choose a new password.
 */
export async function verifyRecoveryOtpAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = typeof formData.get('email') === 'string' ? (formData.get('email') as string).trim() : '';
  const token = typeof formData.get('token') === 'string' ? (formData.get('token') as string).trim() : '';

  const parsed = verifyOtpSchema.safeParse({ email, token });
  if (!parsed.success) {
    return {
      success: false,
      pendingEmail: email,
      error: parsed.error.flatten().fieldErrors.token?.[0] || 'Please enter the recovery code from your email.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  let error;
  try {
    const supabase = await createServerSupabaseClient();
    const result = await supabase.auth.verifyOtp({
      email: parsed.data.email,
      token: parsed.data.token,
      type: 'recovery',
    });
    error = result.error;
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, error: errMsg(err) }, 'Network error during recovery OTP verification');
    return {
      success: false,
      pendingEmail: parsed.data.email,
      error: 'Unable to connect to authentication service. Please try again.',
    };
  }

  if (error) {
    logger.warn({ email: parsed.data.email, error: error.message }, 'Recovery OTP verification failed');
    return {
      success: false,
      pendingEmail: parsed.data.email,
      error: 'Invalid or expired verification code. Please check your inbox or request a new code.',
    };
  }

  revalidatePath('/', 'layout');
  redirect('/reset-password/update');
}

/**
 * Sends a fresh 6-digit signup verification code to an existing unconfirmed account.
 */
export async function requestSignupOtpAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = typeof formData.get('email') === 'string' ? (formData.get('email') as string).trim() : '';
  const parsed = resetPasswordSchema.safeParse({ email });

  if (!parsed.success) {
    return {
      success: false,
      error: 'Please provide a valid email address.',
    };
  }

  try {
    const otpClient = createOtpAuthClient();
    const { error } = await otpClient.auth.resend({
      type: 'signup',
      email: parsed.data.email,
    });

    if (error) {
      logger.warn({ email: parsed.data.email, error: error.message }, 'Signup OTP request failed');
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: true,
      pendingEmail: parsed.data.email,
      message: `We sent a new verification code to ${parsed.data.email}.`,
    };
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, error: errMsg(err) }, 'Network error requesting signup OTP');
    return {
      success: false,
      error: 'Unable to connect to authentication service. Please try again.',
    };
  }
}

/**
 * Resends a 6-digit verification or password-recovery code to the member's email.
 */
export async function resendOtpAction(
  email: string,
  purpose: 'signup' | 'recovery'
): Promise<{ success: boolean; message?: string; error?: string }> {
  const parsed = resetPasswordSchema.safeParse({ email });
  if (!parsed.success) {
    return { success: false, error: 'Please provide a valid email address.' };
  }

  try {
    const otpClient = createOtpAuthClient();
    const { error } =
      purpose === 'signup'
        ? await otpClient.auth.resend({ type: 'signup', email: parsed.data.email })
        : await otpClient.auth.resetPasswordForEmail(parsed.data.email);

    if (error) {
      logger.warn({ email: parsed.data.email, purpose, error: error.message }, 'Failed to resend OTP');
      return { success: false, error: error.message };
    }

    return {
      success: true,
      message: `A new verification code was sent to ${parsed.data.email}.`,
    };
  } catch (err: unknown) {
    logger.error({ email: parsed.data.email, purpose, error: errMsg(err) }, 'Network error resending OTP');
    return {
      success: false,
      error: 'Unable to send a new code right now. Please try again.',
    };
  }
}

/**
 * Terminates the current user's active session.
 */
export async function signOutAction(): Promise<void> {
  try {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
  } catch (err: unknown) {
    logger.error({ error: errMsg(err) }, 'Network error during sign out');
  }
  revalidatePath('/', 'layout');
  redirect('/login');
}
