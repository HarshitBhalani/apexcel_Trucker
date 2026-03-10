"use client";

import React from "react";
import { Eye, Download, Star } from "lucide-react";

  // Tiny green star style to match text size exactly
  const tinyStar = "ml-1.5 text-emerald-500 inline-block align-middle mb-0.5";
export default function UserBank() {
  const tdsFileName = "TDS-Statement-2025.pdf";
  const tdsFileUrl = "/files/tds-file.pdf";

  // Shared button style with #1A5D68
  const actionBtn =
    "flex items-center gap-1 rounded-md bg-[#1A5D68]/10 px-2 py-1 text-xs font-semibold text-[#1A5D68] hover:bg-[#1A5D68] hover:text-white transition-colors dark:bg-[#1A5D68]/20 dark:text-[#4facb9]";

  return (
    <div
      className="
        rounded-2xl border border-[#1A5D68]/20 p-4
        bg-white
        dark:bg-[#111827] dark:border-[#1A5D68]/40
      "
    >
      <h4 className="mb-4 text-sm font-black text-[#1A5D68] dark:text-[#4facb9]">
        Bank Details
      </h4>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        
        {/* 1. Bank Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Bank Name
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            HDFC Bank Ltd.
          </p>
        </div>

        {/* 2. Account Holder Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Account Holder Name
          </p>
          <p className="text-xs font-semibold uppercase text-gray-800 dark:text-gray-100">
            Harshit Bhalani
          </p>
        </div>

        {/* 3. Bank Account Number */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Bank Account Number
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            123456789012
          </p>
        </div>

        {/* 4. IFSC Code */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            IFSC Code
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            HDFC0001234
          </p>
        </div>

        {/* 5. Passbook photo first page */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
           Passbook (First Page)<Star size={10} fill="currentColor" className={tinyStar} />
          </p>
          <div className="flex gap-2">
            <a
              href="/trucker-images/logo/logo.png"
              target="_blank"
              className={actionBtn}
            >
              <Eye size={14} /> View
            </a>
            <a
              href="/trucker-images/logo/logo.png"
              download
              className={actionBtn}
            >
              <Download size={14} /> Download
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}