import React from 'react';

export default function AboutLoading() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-cream animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-[#2c3324] py-24 sm:py-32 border-b border-[#3a4432]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="h-5 w-40 bg-[#3a4432] rounded-full" />
          <div className="h-16 w-3/4 max-w-lg bg-[#3a4432] rounded-2xl" />
          <div className="h-6 w-full max-w-md bg-[#3a4432]/60 rounded-lg" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="h-10 w-3/4 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-xl" />
            <div className="h-5 w-full bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
            <div className="h-5 w-5/6 bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="sm:col-span-2 h-28 rounded-3xl bg-[#f5f2e9] dark:bg-[#161b15] border border-[#e6e1d4] dark:border-[#2c3428]" />
            <div className="h-44 rounded-3xl bg-white dark:bg-[#0f130e] border border-[#e6e1d4] dark:border-[#2c3428]" />
            <div className="h-44 rounded-3xl bg-white dark:bg-[#0f130e] border border-[#e6e1d4] dark:border-[#2c3428]" />
          </div>
        </div>
      </div>
    </div>
  );
}
