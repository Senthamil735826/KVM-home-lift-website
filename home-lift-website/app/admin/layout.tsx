"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  FolderKanban,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // ============================================================
  // LOGIN PAGE
  // ============================================================

  const isLoginPage = pathname === "/admin/login";

  // ============================================================
  // SIDEBAR
  // ============================================================

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // ============================================================
  // LOGOUT
  // ============================================================

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);
      closeSidebar();

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        let message = "Unable to logout. Please try again.";

        try {
          const data = await response.json();

          if (data && typeof data.message === "string") {
            message = data.message;
          }
        } catch {
          // Ignore invalid JSON
        }

        throw new Error(message);
      }

      window.location.replace("/admin/login");
    } catch (error) {
      console.error("Admin logout error:", error);

      setLoggingOut(false);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to logout. Please try again."
      );
    }
  };

  // ============================================================
  // LOGIN PAGE
  // ============================================================

  if (isLoginPage) {
    return <>{children}</>;
  }

  // ============================================================
  // NAVIGATION
  // ============================================================

  const navigation = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Enquiries",
      href: "/admin/enquiries",
      icon: MessageSquare,
    },
    {
      name: "Products",
      href: "/admin/products",
      icon: Package,
    },
    {
      name: "Projects",
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* ========================================================
          DESKTOP SIDEBAR
      ======================================================== */}

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[346px] bg-slate-950 lg:block">
        <div className="flex h-full flex-col">
          {/* ====================================================
              BRAND
          ==================================================== */}

          <div className="flex h-[86px] shrink-0 items-center border-b border-white/10 px-7">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">
                <img
                  src="/images/Company-og-img.jpeg"
                  alt="KVM Home Lift"
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div className="min-w-0">
                <p className="text-[17px] font-bold leading-tight text-white">
                  KVM Admin
                </p>

                <p className="mt-1 text-sm leading-tight text-white/40">
                  Home Lift Portal
                </p>
              </div>
            </div>
          </div>

          {/* ====================================================
              DESKTOP NAVIGATION
          ==================================================== */}

          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <div className="space-y-2">
              {navigation.map(({ name, href, icon: Icon }) => {
                const active = pathname === href;

                return (
                  <a
                    key={href}
                    href={href}
                    className={`flex min-h-[50px] items-center gap-4 rounded-xl px-5 py-3.5 text-[15px] font-semibold transition ${
                      active
                        ? "bg-amber-500 text-slate-950"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={20} strokeWidth={2} />

                    <span>{name}</span>
                  </a>
                );
              })}
            </div>
          </nav>

          {/* ====================================================
              DESKTOP LOGOUT
          ==================================================== */}

          <div className="shrink-0 border-t border-white/10 p-4">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex min-h-[52px] w-full items-center gap-4 rounded-xl px-5 py-3.5 text-[15px] font-semibold text-white/65 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogOut
                size={20}
                className={loggingOut ? "animate-spin" : ""}
              />

              <span>
                {loggingOut ? "Signing out..." : "Logout"}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================
          MOBILE BACKDROP

          IMPORTANT:
          This is ONLY the overlay.
          It must NOT contain the logout button.
      ======================================================== */}

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/55 lg:hidden"
        />
      )}

      {/* ========================================================
          MOBILE SIDEBAR
      ======================================================== */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[310px] max-w-[calc(100vw-48px)] bg-slate-950 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* ==================================================
              MOBILE HEADER
          ================================================== */}

          <div className="flex h-[86px] shrink-0 items-center justify-between border-b border-white/10 px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                <img
                  src="/images/Company-og-img.jpeg"
                  alt="KVM Home Lift"
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div>
                <p className="text-base font-bold leading-tight text-white">
                  KVM Admin
                </p>

                <p className="mt-1 text-sm text-white/40">
                  Home Lift Portal
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeSidebar}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* ==================================================
              MOBILE NAVIGATION
          ================================================== */}

          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <div className="space-y-2">
              {navigation.map(({ name, href, icon: Icon }) => {
                const active = pathname === href;

                return (
                  <a
                    key={href}
                    href={href}
                    onClick={closeSidebar}
                    className={`flex min-h-[54px] items-center gap-4 rounded-xl px-5 py-3.5 text-[16px] font-semibold transition ${
                      active
                        ? "bg-amber-500 text-slate-950"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={21} strokeWidth={2} />

                    <span>{name}</span>
                  </a>
                );
              })}
            </div>
          </nav>

          {/* ==================================================
              MOBILE LOGOUT
          ================================================== */}

          <div className="shrink-0 border-t border-white/10 p-5">
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex min-h-[54px] w-full items-center justify-center gap-4 rounded-xl px-5 py-3.5 text-[16px] font-bold text-white/65 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogOut
                size={21}
                className={loggingOut ? "animate-spin" : ""}
              />

              <span>
                {loggingOut ? "Signing out..." : "Logout"}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================
          MAIN CONTENT

          Desktop:
          left padding exactly matches sidebar width.

          Mobile:
          no sidebar padding.
      ======================================================== */}

      <main className="min-h-screen min-w-0 lg:pl-[346px]">
        {/* ======================================================
            MOBILE TOP BAR
        ====================================================== */}

        <header className="flex h-[86px] shrink-0 items-center border-b border-slate-200 bg-white px-5 lg:hidden">
          <button
            type="button"
            onClick={openSidebar}
            aria-label="Open menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100"
          >
            <Menu size={27} strokeWidth={2} />
          </button>

          <div className="ml-4">
            <p className="text-[17px] font-bold leading-tight text-slate-950">
              KVM Admin
            </p>

            <p className="mt-1 text-sm leading-tight text-slate-400">
              Home Lift Portal
            </p>
          </div>
        </header>

        {/* ======================================================
            PAGE CONTENT
        ====================================================== */}

        <div className="min-h-screen min-w-0">
          {children}
        </div>
      </main>
    </div>
  );
}