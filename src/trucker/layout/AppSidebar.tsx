"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  ComponentType,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { profileData } from "@/trucker/data/profile";

import {
  HorizontaLDots,
} from "../icons";

import SidebarWidget from "./SidebarWidget";

import {
  Squares2X2Icon,
  ClipboardDocumentListIcon,
  ListBulletIcon,
  ChatBubbleLeftRightIcon,
  WalletIcon,
  BuildingOffice2Icon,
  TruckIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

/* ===================== TYPES ===================== */
type NavItem = {
  name: string;
  icon: ComponentType<{ className?: string }>;
  path?: string;
  subItems?: {
    name: string;
    path: string;
  }[];
};
//updated
const TRUCKER_BASE = "/trucker";

/* ===================== MENU DATA ===================== */
const navItems: NavItem[] = [
  { name: "Home", icon: Squares2X2Icon, path: `${TRUCKER_BASE}` },
  { name: "Load", icon: ClipboardDocumentListIcon, path: `${TRUCKER_BASE}/load` },
  { name: "Moves", icon: ListBulletIcon, path: `${TRUCKER_BASE}/moves` },
  {
    name: "Chat",
    icon: ChatBubbleLeftRightIcon,
    path: `${TRUCKER_BASE}/chat`,
  },
  { name: "Branch", icon: BuildingOffice2Icon, path: `${TRUCKER_BASE}/branch` },
  { name: "Truck", icon: TruckIcon, path: `${TRUCKER_BASE}/truck` },
  { name: "Driver", icon: UserIcon, path: `${TRUCKER_BASE}/driver` },
  { name: "Wallet", icon: WalletIcon, path: `${TRUCKER_BASE}/wallet` },
];

/* ===================== COMPONENT ===================== */
const AppSidebar: React.FC = () => {
  
  const { isExpanded, isHovered, isMobileOpen, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const isCollapsed = !isExpanded && !isHovered && !isMobileOpen;

  const [openSubmenu, setOpenSubmenu] = useState<{
    type: "main" | "others";
    index: number;
  } | null>(null);

  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>(
    {},
  );

  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  useEffect(() => {
    if (!openSubmenu) return;
    const key = `${openSubmenu.type}-${openSubmenu.index}`;
    const el = subMenuRefs.current[key];
    if (el) {
      setSubMenuHeight((prev) => ({ ...prev, [key]: el.scrollHeight }));
    }
  }, [openSubmenu]);

  const handleSubmenuToggle = (index: number, type: "main" | "others") => {
    setOpenSubmenu((prev) =>
      prev && prev.type === type && prev.index === index
        ? null
        : { type, index },
    );
  };

  const renderMenuItems = (items: NavItem[], type: "main" | "others") => (
    <ul className="space-y-1.5">
      {items.map((nav, index) => {
        const Icon = nav.icon;
        const isOpen =
          openSubmenu?.type === type && openSubmenu?.index === index;
        const isItemActive = nav.path ? isActive(nav.path) : isOpen;
        const baseItemClass = isCollapsed
          ? "group flex items-center justify-center px-0 py-3 rounded-xl transition-all"
          : "group flex items-center gap-3 px-4 py-3 rounded-xl transition-all";
        const itemStateClass = isItemActive
          ? "bg-[#268999] text-white font-black shadow-md shadow-teal-900/20"
          : "text-gray-900 hover:bg-orange-50 hover:text-orange-600 font-bold";

        return (
          <li key={nav.name}>
            {nav.subItems ? (
              <button
                onClick={() => handleSubmenuToggle(index, type)}
                className={`${baseItemClass} ${itemStateClass}`}
              >
                <Icon
                  className={`h-5 w-5 ${
                    isItemActive
                      ? "text-white"
                      : "text-[#268999] group-hover:text-orange-600"
                  }`}
                />
                {!isCollapsed && <span>{nav.name}</span>}
              </button>
            ) : (
              nav.path && (
                <Link
                  href={nav.path}
                  className={`${baseItemClass} ${itemStateClass}`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      isItemActive
                        ? "text-white"
                        : "text-[#268999] group-hover:text-orange-600"
                    }`}
                  />
                  {!isCollapsed && <span>{nav.name}</span>}
                </Link>
              )
            )}

            {nav.subItems && !isCollapsed && (
              <div
                ref={(el) => {
                  subMenuRefs.current[`${type}-${index}`] = el;
                }}
                className="overflow-hidden transition-all duration-300"
                style={{
                  height: isOpen
                    ? `${subMenuHeight[`${type}-${index}`] || 0}px`
                    : "0px",
                }}
              >
                <ul className="mt-2 ml-9 space-y-1">
                  {nav.subItems.map((sub) => (
                    <li key={sub.name}>
                      <Link
                        href={sub.path}
                        className={`group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all ${
                          isActive(sub.path)
                            ? "bg-[#268999] text-white font-black shadow-md shadow-teal-900/20"
                            : "text-gray-900 hover:bg-orange-50 hover:text-orange-600 font-bold"
                        }`}
                      >
                        {sub.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-screen flex flex-col border-r border-gray-200 bg-white shadow-sm transition-all duration-300
        ${isCollapsed ? "w-20" : "w-72"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* LOGO */}
      <div className="h-24 shrink-0 border-b border-gray-100 bg-white px-6">
        <Link href={TRUCKER_BASE} className="flex h-full items-center justify-center gap-3">
          <Image
            src="/trucker-images/logo/logo.png"
            alt="Logo"
            width={isCollapsed ? 48 : 65}
            height={isCollapsed ? 48 : 65}
            priority
          />
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-2xl font-black tracking-tight text-[#1a5d68]">
                {profileData.companyName}
              </p>
              <p className="truncate text-xs font-black uppercase tracking-widest text-orange-500">
                Trucker
              </p>
            </div>
          )}
        </Link>
      </div>

      {/* SCROLL */}
      <div className="sidebar-scroll-hidden flex-1 overflow-y-auto overflow-x-hidden bg-white px-4 py-6">
        <nav className="space-y-6">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-black uppercase tracking-widest text-orange-500">
              Operations
            </p>
          )}

          <div>{renderMenuItems(navItems, "main")}</div>

          {isCollapsed ? (
            <h2 className="mb-3 text-center text-gray-400">
              <HorizontaLDots />
            </h2>
          ) : null}
        </nav>

        {!isCollapsed && <SidebarWidget />}
      </div>
    </aside>
  );
};

export default AppSidebar;

