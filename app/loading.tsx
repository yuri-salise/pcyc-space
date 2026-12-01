import React from 'react';

export default function RootLoading() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-cream animate-pulse">
      {/* Hero Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="h-6 w-36 bg-[#e6e1d4]/50 dark:bg-[#1f261c] rounded-full" />
            <div className="h-16 sm:h-20 w-4/5 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-2xl" />
            <div className="h-6 w-full max-w-md bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
            <div className="h-6 w-3/4 max-w-sm bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
            <div className="flex gap-4 pt-4">
              <div className="h-12 w-44 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-full" />
              <div className="h-12 w-40 bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-full" />
            </div>
          </div>
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-lg aspect-[4/5] rounded-3xl bg-[#e6e1d4]/30 dark:bg-[#161b15] border border-[#e6e1d4]/40 dark:border-[#2c3428]" />
          </div>
        </div>
      </div>

      {/* Stats Bar Skeleton */}
      <div className="bg-[#2c3324]/10 dark:bg-[#161b15] py-10 border-y border-[#e6e1d4]/40 dark:border-[#2c3428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="h-16 bg-[#e6e1d4]/40 dark:bg-[#1f261c] rounded-2xl mx-auto w-40" />
          <div className="h-16 bg-[#e6e1d4]/40 dark:bg-[#1f261c] rounded-2xl mx-auto w-40" />
          <div className="h-16 bg-[#e6e1d4]/40 dark:bg-[#1f261c] rounded-2xl mx-auto w-40" />
        </div>
      </div>
    </div>
  );
}
