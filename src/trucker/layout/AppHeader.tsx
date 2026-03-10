"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarClock, ChevronDown } from "lucide-react";
import NotificationDropdown from "@/trucker/components/header/NotificationDropdown";
import UserDropdown from "@/trucker/components/header/UserDropdown";
import { useSidebar } from "@/trucker/context/SidebarContext";

type CurrentTrucker = {
  id: string;
  name: string;
  mobileNumber: string;
  profileImageUrl?: string | null;
};

const AppHeader: React.FC = () => {
  const { toggleSidebar, toggleMobileSidebar } = useSidebar();
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [currentTrucker, setCurrentTrucker] = useState<CurrentTrucker | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const loadCurrentTrucker = async () => {
      try {
        const res = await fetch("/api/trucker/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        const data = await res.json();

        if (res.ok && data?.success) {
          setCurrentTrucker(data.trucker);
        }
      } catch (error) {
        console.error("TRUCKER_HEADER_ME_ERROR", error);
      }
    };

    loadCurrentTrucker();
  }, []);

  const handleToggle = () => {
    if (window.innerWidth >= 1024) {
      toggleSidebar();
      return;
    }
    toggleMobileSidebar();
  };

  const formattedDate =
    currentTime?.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }) || "Loading date...";

  const formattedTime =
    currentTime?.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }) || "--:--:--";

  const displayImage = currentTrucker?.profileImageUrl || "/user.png";

  return (
    <header className="h-20 bg-white border-b border-teal-100 flex items-center justify-between px-4 lg:px-6 z-40 shrink-0 sticky top-0 shadow-sm">
      <div className="flex items-center gap-4 sm:gap-6 flex-1">
        <button
          onClick={handleToggle}
          className="w-10 h-10 rounded-xl bg-[#F0F7F8] border border-teal-100 flex items-center justify-center text-[#1a5d68] hover:bg-orange-50 hover:border-orange-100 hover:text-orange-600 transition-all shadow-sm shrink-0"
        >
          <Image
            src="/trucker-images/logo/menu.png"
            alt="Menu"
            width={20}
            height={20}
            className="object-contain"
          />
        </button>

        <div className="hidden sm:flex items-center gap-3 bg-[#F0F7F8]/50 px-4 py-2 rounded-xl border border-teal-50">
          <CalendarClock size={16} className="text-[#268999]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-[#268999]/70 uppercase tracking-widest leading-none mb-1">
              {formattedDate}
            </span>
            <span className="text-sm font-black text-[#1a5d68] leading-none">
              {formattedTime}{" "}
              <span className="text-[10px] text-orange-500 ml-1">IST</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 lg:gap-5 justify-end">
        <div className="hidden md:flex items-center bg-orange-50 border border-orange-100 px-4 py-2 rounded-xl max-w-xs xl:max-w-md overflow-hidden relative shadow-inner">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse mr-3 shrink-0" />
          <p className="text-xs font-bold text-orange-700 truncate">
            Notifications will be connected next
          </p>
        </div>

        <NotificationDropdown />

        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 p-1.5 pr-4 rounded-full bg-white border border-teal-100 hover:bg-[#F0F7F8] transition-all shadow-sm group"
          >
            <div className="w-8 h-8 rounded-full bg-[#268999] flex items-center justify-center overflow-hidden text-white font-black text-sm border-2 border-white shadow-sm group-hover:bg-orange-500 transition-colors relative">
              <Image
                src={displayImage}
                alt={currentTrucker?.name || "Trucker"}
                fill
                className="object-cover"
              />
            </div>

            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-black text-black leading-none">
                {currentTrucker?.name || "Harshit"}
              </span>
              <span className="mt-0.5 text-[9px] font-bold uppercase tracking-widest">
                <span className="text-[#FB6514]">APML</span>
                <span className="text-green-600">XXXX</span>
              </span>
            </div>

            <ChevronDown
              size={14}
              className="text-[#268999]/50 hidden sm:block ml-1 group-hover:text-[#268999] transition-colors"
            />
          </button>

          {isProfileOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setIsProfileOpen(false)}
              />
              <div className="absolute top-full right-0 mt-3 z-50 w-64">
                <div className="bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(38,137,153,0.15)] border border-teal-100 overflow-hidden">
                  <UserDropdown />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
