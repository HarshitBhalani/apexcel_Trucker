"use client";

import "flatpickr/dist/flatpickr.css";
import { SidebarProvider } from "@/trucker/context/SidebarContext";
import { useSidebar } from "@/trucker/context/SidebarContext";
import AppHeader from "@/trucker/layout/AppHeader";
import AppSidebar from "@/trucker/layout/AppSidebar";
import Backdrop from "@/trucker/layout/Backdrop";
import "./trucker-globals.css";
import React from "react";

function TruckerShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 xl:flex">
      {/* Sidebar and Backdrop */}
      <AppSidebar />
      <Backdrop />
      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin}`}
      >
        {/* Header */}
        <AppHeader />
        {/* Page Content */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">{children}</div>
      </div>
    </div>
  );
}

export default function TruckerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <TruckerShell>{children}</TruckerShell>
    </SidebarProvider>
  );
}



