import React from 'react';

export default function ProductDetailLoading() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-cream animate-pulse">
      {/* Breadcrumb Skeleton */}
      <div className="bg-[#f5f2e9] dark:bg-[#161b15] py-3.5 border-b border-[#e6e1d4] dark:border-[#2c3428]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-md" />
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Showcase Skeleton */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-square w-full rounded-3xl bg-white dark:bg-[#161b15] border border-[#e6e1d4] dark:border-[#2c3428] p-8 flex items-center justify-center">
              <div className="h-4/5 w-4/5 bg-[#f5f2e9] dark:bg-[#1f261c] rounded-2xl" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-2xl bg-white dark:bg-[#161b15] border border-[#e6e1d4] dark:border-[#2c3428] p-2">
                  <div className="h-full w-full bg-[#f5f2e9] dark:bg-[#1f261c] rounded-xl" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Order Form Skeleton */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="h-6 w-28 bg-[#e6e1d4]/70 dark:bg-[#1f261c] rounded-full" />
              <div className="h-10 w-3/4 bg-[#e6e1d4]/80 dark:bg-[#1f261c] rounded-2xl" />
              <div className="h-8 w-36 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-xl" />
            </div>

            <div className="space-y-2 py-4 border-y border-[#e6e1d4] dark:border-[#2c3428]">
              <div className="h-4 w-full bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
              <div className="h-4 w-5/6 bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
              <div className="h-4 w-2/3 bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
            </div>

            <div className="space-y-4">
              <div className="h-5 w-24 bg-[#e6e1d4]/60 dark:bg-[#1f261c] rounded-md" />
              <div className="flex gap-2.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-10 w-12 rounded-xl bg-white dark:bg-[#161b15] border border-[#e6e1d4] dark:border-[#2c3428]" />
                ))}
              </div>
            </div>

            <div className="h-14 w-full rounded-2xl bg-[#2c3324]/60 dark:bg-[#e0a861]/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
