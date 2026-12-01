import React from 'react';

export default function MerchLoading() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-cream animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-[#f5f2e9] dark:bg-[#161b15] py-24 sm:py-32 border-b border-[#e6e1d4] dark:border-[#2c3428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="h-5 w-32 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-full" />
              <div className="h-16 w-3/4 bg-[#e6e1d4]/80 dark:bg-[#1f261c] rounded-2xl" />
              <div className="h-5 w-full max-w-sm bg-[#e6e1d4]/50 dark:bg-[#191f17] rounded-lg" />
            </div>
            <div className="h-44 rounded-3xl bg-white dark:bg-[#0f130e] border border-[#e6e1d4] dark:border-[#2c3428]" />
          </div>
        </div>
      </div>

      {/* Products Grid Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rounded-3xl bg-white dark:bg-[#161b15] border border-[#e6e1d4] dark:border-[#2c3428] p-4 space-y-4">
              <div className="aspect-square w-full bg-[#f5f2e9] dark:bg-[#0f130e] rounded-2xl" />
              <div className="h-5 w-3/4 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-lg" />
              <div className="h-4 w-1/2 bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
