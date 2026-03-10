"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Crown } from "lucide-react";

export default function MembershipPage() {
  return (
    <div className="flex min-h-[calc(100vh-8.5rem)] flex-col items-center justify-center overflow-hidden bg-white p-6 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 md:mb-8 md:h-24 md:w-24">
        <Crown className="h-10 w-10 text-[#268999] md:h-12 md:w-12" />
      </div>

      <h1 className="mb-4 px-4 text-2xl font-black uppercase tracking-tight text-gray-900 md:text-4xl">
        Membership <span className="text-orange-500">Coming Soon</span>
      </h1>

      <p className="mb-8 max-w-xs px-2 text-sm font-medium leading-relaxed text-gray-600 md:mb-10 md:max-w-md md:text-base">
        We are currently working on our Membership features. Soon, you will be able to access exclusive rates and premium benefits right here.
      </p>

      <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 md:mb-12">
        <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500 md:h-3 md:w-3" />
        </span>
        <span className="text-[9px] font-black uppercase tracking-widest text-orange-700 md:text-[10px]">
          Under Development
        </span>
      </div>

      <Link
        href="/trucker"
        className="flex w-full max-w-[240px] items-center justify-center gap-2 rounded-xl bg-[#268999] px-6 py-3 text-xs font-black uppercase tracking-wide text-white shadow-lg shadow-teal-900/20 transition-all hover:bg-[#1f6d7a] md:text-sm"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      <div className="mt-10 text-[10px] font-black uppercase tracking-widest md:mt-16 md:text-[11px]">
        <span className="text-orange-500">Apexcel</span>{" "}
        <span className="text-[#268999]">Move</span>{" "}
        <span className="text-gray-400">©</span>{" "}
        <span className="text-black">2026</span>
      </div>
    </div>
  );
}
