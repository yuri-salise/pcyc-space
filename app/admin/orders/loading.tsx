import React from 'react';

export default function AdminOrdersLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-white dark:bg-[#161b15] p-6 rounded-2xl border border-[#e6e1d4] dark:border-[#2c3428] space-y-3">
        <div className="h-7 w-56 bg-[#e6e1d4]/70 dark:bg-[#1f261c] rounded-xl" />
        <div className="h-4 w-96 max-w-full bg-[#e6e1d4]/40 dark:bg-[#191f17] rounded-lg" />
      </div>

      {/* Metric Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-[#161b15] p-5 rounded-2xl border border-[#e6e1d4] dark:border-[#2c3428] space-y-3">
            <div className="h-4 w-24 bg-[#e6e1d4]/50 dark:bg-[#1f261c] rounded-md" />
            <div className="h-8 w-16 bg-[#e6e1d4]/80 dark:bg-[#1f261c] rounded-lg" />
          </div>
        ))}
      </div>

      {/* Orders Table Skeleton */}
      <div className="bg-white dark:bg-[#161b15] p-6 rounded-2xl border border-[#e6e1d4] dark:border-[#2c3428] space-y-4">
        <div className="h-10 w-full bg-[#e6e1d4]/30 dark:bg-[#191f17] rounded-xl" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-14 w-full bg-[#e6e1d4]/20 dark:bg-[#191f17] rounded-xl" />
        ))}
      </div>
    </div>
  );
}
