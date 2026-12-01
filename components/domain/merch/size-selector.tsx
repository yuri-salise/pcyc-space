'use client';

import React, { useState } from 'react';

const STANDARD_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', 'One Size'];

interface SizeSelectorProps {
  initialSizes?: string[];
  name?: string;
}

export function SizeSelector({ initialSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL'], name = 'sizes' }: SizeSelectorProps) {
  const [selectedSizes, setSelectedSizes] = useState<string[]>(initialSizes);

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      // Don't allow deselecting all
      if (selectedSizes.length > 1) {
        setSelectedSizes(selectedSizes.filter((s) => s !== size));
      }
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const selectAll = () => {
    setSelectedSizes(STANDARD_SIZES.filter((s) => s !== 'One Size'));
  };

  const selectOneSizeOnly = () => {
    setSelectedSizes(['One Size']);
  };

  return (
    <div className="space-y-3 p-4 rounded-2xl bg-[#f5f2e9] dark:bg-[#1f261c] border border-[#e6e1d4] dark:border-[#2c3428]">
      <div className="flex items-center justify-between">
        <div>
          <label className="text-xs font-semibold text-[#2c3324] dark:text-[#fefcf1] block">
            Available Manufactured Sizes
          </label>
          <span className="text-xs text-[#555b4e] dark:text-[#a3ab98]">
            Select all sizes currently open for member ordering
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={selectAll}
            className="text-xs font-semibold text-[#775a26] dark:text-[#e2c08d] hover:underline"
          >
            All Apparel
          </button>
          <span className="text-xs text-[#555b4e] dark:text-[#a3ab98]">|</span>
          <button
            type="button"
            onClick={selectOneSizeOnly}
            className="text-xs font-semibold text-[#775a26] dark:text-[#e2c08d] hover:underline"
          >
            One Size
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {STANDARD_SIZES.map((size) => {
          const isSelected = selectedSizes.includes(size);
          return (
            <label
              key={size}
              className={`flex items-center justify-center min-w-[50px] h-10 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                isSelected
                  ? 'border-[#2c3324] dark:border-[#e0a861] bg-[#2c3324] dark:bg-[#e0a861] text-[#fefcf1] dark:text-[#161b15] shadow-xs ring-1 ring-[#2c3324] dark:ring-[#e0a861]'
                  : 'border-[#e6e1d4] dark:border-[#2c3428] bg-white dark:bg-[#161b15] text-[#4a5143] dark:text-[#a3ab98] hover:bg-[#e6e1d4]/40 dark:hover:bg-[#2c3428]'
              }`}
            >
              <input
                type="checkbox"
                name={name}
                value={size}
                checked={isSelected}
                onChange={() => toggleSize(size)}
                className="sr-only"
              />
              <span>{size}</span>
            </label>
          );
        })}
      </div>

      <p className="text-xs text-[#555b4e] dark:text-[#a3ab98] pt-1">
        Active in store: <strong className="text-[#2c3324] dark:text-[#fefcf1]">{selectedSizes.join(', ')}</strong>
      </p>
    </div>
  );
}
