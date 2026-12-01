import React from 'react';
import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'text-center py-16 px-6 rounded-3xl bg-white dark:bg-[#161b15] border border-[#e6e1d4] dark:border-[#2c3428] shadow-xs max-w-lg mx-auto space-y-4',
        className
      )}
    >
      <div className="h-16 w-16 rounded-2xl bg-[#f5f2e9] dark:bg-[#1f261c] text-[#775a26] dark:text-[#e2c08d] border border-[#e6e1d4] dark:border-[#2c3428] mx-auto flex items-center justify-center">
        <Icon className="h-8 w-8" />
      </div>
      <div className="space-y-1.5">
        <h3 className="font-semibold text-xl text-[#2c3324] dark:text-[#fefcf1]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#555b4e] dark:text-[#a3ab98] leading-relaxed max-w-sm mx-auto">
          {description}
        </p>
      </div>
      {actionLabel && (
        <div className="pt-2">
          {actionHref ? (
            <Link href={actionHref}>
              <Button variant="primary" size="md">
                {actionLabel}
              </Button>
            </Link>
          ) : (
            <Button variant="primary" size="md" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
