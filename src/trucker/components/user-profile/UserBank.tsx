"use client";

import React from "react";

export default function UserBank() {
  const tdsFileName = "TDS-Statement-2025.pdf";
  const tdsFileUrl = "/files/tds-file.pdf";

  return (
    <div
      className="
        rounded-2xl border border-orange-200 p-4
        bg-white
        dark:bg-[#111827] dark:border-orange-500/40
      "
    >
      <h4 className="mb-4 text-sm font-black text-orange-600 dark:text-orange-400">
        Bank Details
      </h4>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Account Holder Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Account Holder Name
          </p>
          <p className="text-xs font-semibold uppercase text-gray-800 dark:text-gray-100">
            Harshit Bhalani
          </p>
        </div>

        {/* Bank Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Bank Name
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            HDFC Bank Ltd.
          </p>
        </div>
        

        {/* Passbook photo first page */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
           Passbook (first Page)
          </p>
          <div className="flex gap-3 text-xs font-semibold">
            <a
              href="/trucker-images/logo/logo.png"
              target="_blank"
              className="text-orange-600 hover:underline dark:text-orange-400"
            >
              View
            </a>
            <a
              href="/trucker-images/logo/logo.png"
              download
              className="text-orange-600 hover:underline dark:text-orange-400"
            >
              Download
            </a>
          </div>
        </div>
        

        {/* Bank Account Number */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Bank Account Number
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            123456789012
          </p>
        </div>

        {/* Re-enter Bank Account Number */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Re-enter Bank Account Number
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            123456789012
          </p>
        </div>

        {/* IFSC Code */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            IFSC Code
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            HDFC0001234
          </p>
        </div>
      </div>
    </div>
  );
}

