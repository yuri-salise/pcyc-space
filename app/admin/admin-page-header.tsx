import React from 'react';

interface AdminPageHeaderProps {
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export function AdminPageHeader({ title, description, actions }: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-2xl space-y-1">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#2c3324] dark:text-[#fefcf1]">
          {title}
        </h1>
        <p className="text-[#565d4b] dark:text-[#a3ab98]">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
    </div>
  );
}
