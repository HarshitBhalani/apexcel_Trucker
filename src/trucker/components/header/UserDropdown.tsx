"use client";

import React from "react";
import { User, LogOut, CreditCard, Gift, Globe, HelpCircle, Trash2 } from "lucide-react";

export default function UserDropdown() {
  return (
    <div className="p-3 space-y-1">
      <a
        href="/trucker/profil"
        className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-teal-50 text-sm font-bold text-[#1a5d68] hover:text-orange-600 transition-colors group"
      >
        <User
          size={18}
          className="text-[#268999] group-hover:text-orange-500 transition-colors"
        />
        Profile
      </a>
      <a
        href="/trucker/membership"
        className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-teal-50 text-sm font-bold text-[#1a5d68] hover:text-orange-600 transition-colors group"
      >
        <CreditCard
          size={18}
          className="text-[#268999] group-hover:text-orange-500 transition-colors"
        />
        Membership
      </a>
      <a
        href="/trucker/refer"
        className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-teal-50 text-sm font-bold text-[#1a5d68] hover:text-orange-600 transition-colors group"
      >
        <Gift
          size={18}
          className="text-[#268999] group-hover:text-orange-500 transition-colors"
        />
        Refer & Earn
      </a>
      <a
        href="/trucker/language"
        className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-teal-50 text-sm font-bold text-[#1a5d68] hover:text-orange-600 transition-colors group"
      >
        <Globe
          size={18}
          className="text-[#268999] group-hover:text-orange-500 transition-colors"
        />
        Language
      </a>
      <a
        href="/trucker/help"
        className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-teal-50 text-sm font-bold text-[#1a5d68] hover:text-orange-600 transition-colors group"
      >
        <HelpCircle
          size={18}
          className="text-[#268999] group-hover:text-orange-500 transition-colors"
        />
        Help & Support
      </a>

      <div className="border-t border-teal-50 pt-3 grid grid-cols-2 gap-2">
        <button
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-teal-50 hover:bg-[#268999] hover:text-white text-xs font-black text-[#268999] transition-colors shadow-sm group"
        >
          <LogOut
            size={14}
            className="text-[#268999] group-hover:text-white"
          />
          Logout
        </button>
        <button
          className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-red-50 hover:bg-red-600 hover:text-white text-xs font-black text-red-600 transition-colors shadow-sm group"
        >
          <Trash2
            size={14}
            className="text-red-600 group-hover:text-white"
          />
          Delete
        </button>
      </div>
    </div>
  );
}