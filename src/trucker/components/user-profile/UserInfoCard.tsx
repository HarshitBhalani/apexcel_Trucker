"use client";

import React from "react";
import { profileData } from "@/trucker/data/profile";

export default function UserInfoCard() {
  return (
    <div
      className="
        rounded-2xl border border-orange-200 p-4
        bg-white
        dark:bg-[#111827] dark:border-orange-500/40
      "
    >
      <h4 className="mb-4 text-sm font-black text-orange-600 dark:text-orange-400">
        Personal & Company Details
      </h4>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Full Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Full Name
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            {profileData.fullName}
          </p>
        </div>

        {/* Company Name */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Company Name & branch name
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            {profileData.companyName}
          </p>
        </div>

        {/* Company Address */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Company Address
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            {profileData.companyAddress}
          </p>
        </div>

        {/* Designation */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Designation
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            {profileData.designation}
          </p>
        </div>

        {/* Mobile Number */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Mobile Number
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            {profileData.mobileNumber}
          </p>
        </div>

        {/* Email ID */}
        <div>
          <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
            Email ID
          </p>
          <p className="text-xs font-semibold text-gray-800 dark:text-gray-100">
            {profileData.email}
          </p>
        </div>


      </div>
    </div>
  );
}

