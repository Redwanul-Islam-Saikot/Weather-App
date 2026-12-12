"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CloudSun,
  LayoutDashboard,
  AlertTriangle,
  MapPin,
  ThermometerSun,
  Radio,
  Globe,
  LogOut,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

interface SubItem {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  href?: string;
  icon: any;
  subItems?: SubItem[];
}

const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "EMERGENCY ALERTS",
    icon: AlertTriangle,
    subItems: [
      { label: "Active Alert Banners", href: "/dashboard/alerts/active" },
      { label: "Severe Weather Warnings", href: "/dashboard/alerts/severe" },
      { label: "Create New Alert", href: "/dashboard/alerts/create" },
    ],
  },
  {
    label: "FEATURED CITIES",
    icon: MapPin,
    subItems: [
      { label: "All Monitored Cities", href: "/dashboard/cities/list" },
      { label: "Pinned Home Cities", href: "/dashboard/cities/pinned" },
      { label: "Add New City", href: "/dashboard/cities/add" },
    ],
  },
  {
    label: "WEATHER OVERRIDES",
    icon: ThermometerSun,
    subItems: [
      { label: "Live Temp Overrides", href: "/dashboard/overrides/temperature" },
      { label: "Condition Overrides", href: "/dashboard/overrides/condition" },
    ],
  },
  {
    label: "FORECAST & RADAR",
    icon: Radio,
    subItems: [
      { label: "Hourly & 7-Day Feeds", href: "/dashboard/forecast/feeds" },
      { label: "AQI & UV Metrics", href: "/dashboard/forecast/metrics" },
    ],
  },
  {
    label: "PORTAL SETTINGS",
    icon: Globe,
    subItems: [
      { label: "API Configurations", href: "/dashboard/settings/api" },
      { label: "User App Controls", href: "/dashboard/settings/app" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleLogout = () => {
    localStorage.removeItem("weather_admin_email");
    sessionStorage.removeItem("weather_admin_email");
    router.push("/");
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-slate-200/80 bg-white">
      {/* Brand Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-[#008744] ring-1 ring-emerald-200">
          <CloudSun className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-sm font-bold leading-tight text-slate-900">
            Weather Control
          </h2>
          <p className="text-[10px] font-bold tracking-wider text-[#008744] uppercase">
            ADMIN PANEL
          </p>
        </div>
      </div>

      {/* Menu List */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isDirectActive = item.href && pathname === item.href;
          const isSubActive = item.subItems?.some((sub) => pathname === sub.href);
          const isOpen = openMenus[item.label] || isSubActive;

          if (item.href) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                  isDirectActive
                    ? "bg-[#008744] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className={`h-4 w-4 ${isDirectActive ? "text-white" : "text-slate-400"}`} />
                {item.label}
              </Link>
            );
          }

          return (
            <div key={item.label} className="space-y-1">
              <button
                onClick={() => toggleMenu(item.label)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  isSubActive
                    ? "bg-emerald-50 text-[#008744]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 ${isSubActive ? "text-[#008744]" : "text-slate-400"}`} />
                  {item.label}
                </span>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>

              {/* Sub-sections Dropdown */}
              {isOpen && item.subItems && (
                <div className="ml-4 space-y-1 border-l border-slate-200 pl-3">
                  {item.subItems.map((sub) => {
                    const activeSub = pathname === sub.href;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`block rounded-lg px-3 py-2 text-[11px] font-medium transition ${
                          activeSub
                            ? "bg-[#008744] font-semibold text-white"
                            : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Logout */}
      <div className="border-t border-slate-100 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </aside>
  );
}