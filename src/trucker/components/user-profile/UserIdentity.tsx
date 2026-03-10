"use client";

import React from "react";
import { Eye, Download, Star } from "lucide-react";

export default function UserIdentity() {
  const tdsNumber = "TDS-IND-784512";

  const actionBtn =
    "flex items-center gap-1 rounded-md bg-[#1A5D68]/10 px-2 py-1 text-xs font-semibold text-[#1A5D68] hover:bg-[#1A5D68] hover:text-white transition-colors dark:bg-[#1A5D68]/20 dark:text-[#4facb9]";

  // Tiny green star style to match text size exactly
  const tinyStar = "ml-1.5 text-emerald-500 inline-block align-middle mb-0.5";

  return (
    <div
      className="
        rounded-2xl border border-[#1A5D68]/20 p-4
        bg-white
        dark:bg-[#111827] dark:border-[#1A5D68]/40
      "
    >
      <h4 className="mb-4 text-sm font-black text-[#1A5D68] dark:text-[#4facb9]">
        Identity & Compliance
      </h4>

      <div className="space-y-6">

        {/* Aadhaar Section */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
              Aadhaar Card Number
            </p>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
              1234 5678 9012
            </p>
          </div>

          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 flex items-center">
              Aadhaar Card (Front)
              <Star size={10} fill="currentColor" className={tinyStar} />
            </p>
            <div className="flex gap-2">
              <a href="/trucker-images/logo/logo.png" target="_blank" className={actionBtn}>
                <Eye size={14} /> View
              </a>
              <a href="/trucker-images/logo/logo.png" download className={actionBtn}>
                <Download size={14} /> Download
              </a>
            </div>
          </div>

          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 flex items-center">
              Aadhaar Card (Back)
              <Star size={10} fill="currentColor" className={tinyStar} />
            </p>
            <div className="flex gap-2">
              <a href="/dummy-files/aadhaar-back.jpg" target="_blank" className={actionBtn}>
                <Eye size={14} /> View
              </a>
              <a href="/dummy-files/aadhaar-back.jpg" download className={actionBtn}>
                <Download size={14} /> Download
              </a>
            </div>
          </div>
        </div>

        {/* PAN Section */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
              PAN Card Number
            </p>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
              ABCDE1234F
            </p>
          </div>

          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 flex items-center">
              PAN Card (Front)
              <Star size={10} fill="currentColor" className={tinyStar} />
            </p>
            <div className="flex gap-2">
              <a href="/dummy-files/pan-front.jpg" target="_blank" className={actionBtn}>
                <Eye size={14} /> View
              </a>
              <a href="/dummy-files/pan-front.jpg" download className={actionBtn}>
                <Download size={14} /> Download
              </a>
            </div>
          </div>
        </div>

        {/* GST Section */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
              GST Number
            </p>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
              24ABCDE1234F1Z5
            </p>
          </div>

          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 flex items-center">
              GST Certificate
              <Star size={10} fill="currentColor" className={tinyStar} />
            </p>
            <div className="flex gap-2">
              <a href="/dummy-files/gst-certificate.pdf" target="_blank" className={actionBtn}>
                <Eye size={14} /> View
              </a>
              <a href="/dummy-files/gst-certificate.pdf" download className={actionBtn}>
                <Download size={14} /> Download
              </a>
            </div>
          </div>
        </div>

        {/* TDS Section */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
              TDS Number
            </p>
            <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
              {tdsNumber}
            </p>
          </div>

          <div>
            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400 flex items-center">
              TDS File
              <Star size={10} fill="currentColor" className={tinyStar} />
            </p>
            <div className="flex gap-2">
              <a href="/dummy-files/tds-certificate.pdf" target="_blank" className={actionBtn}>
                <Eye size={14} /> View
              </a>
              <a href="/dummy-files/tds-certificate.pdf" download className={actionBtn}>
                <Download size={14} /> Download
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}