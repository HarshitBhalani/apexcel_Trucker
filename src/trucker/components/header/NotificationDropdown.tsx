"use client";

import React, { useState } from "react";
import { Bell } from "lucide-react";
import { Dropdown } from "../ui/dropdown/Dropdown";

export default function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-[#F0F7F8] text-[#1a5d68] shadow-sm transition-colors hover:bg-teal-50 hover:text-[#268999]"
        aria-label="Notifications"
      >
        <Bell size={18} />
      </button>

      <Dropdown
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="absolute right-0 mt-3 w-80 rounded-2xl border border-teal-100 bg-white p-3 shadow-[0_20px_60px_-15px_rgba(38,137,153,0.15)]"
      >
        <h5 className="mb-3 border-b border-teal-50 pb-2 text-sm font-black text-[#1a5d68]">
          Notifications
        </h5>
        <div className="rounded-xl border border-orange-100 bg-orange-50 px-3 py-2 text-xs font-bold text-orange-700">
          Notifications will be connected next
        </div>
      </Dropdown>
    </div>
  );
}
