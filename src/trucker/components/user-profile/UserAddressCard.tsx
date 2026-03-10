"use client";

import React from "react";

export default function UserAddressCard() {
  return (
    <div
      className="
        rounded-2xl border border-[#1A5D68]/20 p-4
        bg-white
        dark:bg-[#111827] dark:border-[#1A5D68]/40
      "
    >
      <h4 className="mb-4 text-sm font-black text-[#1A5D68] dark:text-[#4facb9]">
        Address Details
      </h4>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* 1. Building / Apartment Number */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Building / Apartment Number
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            A-504, Green Heights
          </p>
        </div>

        {/* 2. Area Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Area Name
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            Vastrapur
          </p>
        </div>

        {/* 3. PIN Code (Updated Position) */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            PIN Code
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            333890
          </p>
        </div>

        {/* 4. Landmark */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Landmark
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            Near Alpha Mall
          </p>
        </div>

        {/* 5. City */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            City
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            Ahmedabad
          </p>
        </div>

        {/* 6. State */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            State
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            Gujarat
          </p>
        </div>

        {/* 7. Country */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Country
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            India
          </p>
        </div>
      </div>
    </div>
  );
}