"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  Package,
  FolderKanban,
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

  /*
   * LOGIN PAGE:
   * /admin/login
   *
   * Login page-la sidebar / hamburger / admin topbar
   * edhuvum show aagakoodadhu.
   */
  const isLoginPage = pathname === "/admin/login";

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  // Route change aagumbodhu sidebar close
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Desktop-ku resize pannumbodhu sidebar close
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Escape press pannina mobile sidebar close
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /*
   * IMPORTANT:
   * Login page-ku AdminLayout UI vendam.
   * Login page children mattum render pannuvom.
   */
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-slate-100">
      <div className="flex h-full w-full">

        {/* =====================================================
            DESKTOP SIDEBAR
        ===================================================== */}

        <aside className="hidden h-screen w-64 shrink-0 bg-slate-950 text-white md:flex">
          <div className="flex h-full w-full flex-col">

            {/* Logo */}
            <div className="shrink-0 border-b border-white/10 px-6 py-5">
              <img
                src="/images/icon-removebg-preview.png"
                alt="KVM Home Lift"
                className="h-16 w-auto object-contain"
              />

              <p className="mt-2 text-xs text-white/50">
                Home Lift Management
              </p>
            </div>

            {/* Desktop Navigation */}
            <nav className="flex-1 overflow-y-auto px-4 py-6">
              <div className="space-y-2">

                <a
                  href="/admin/dashboard"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <LayoutDashboard size={19} />
                  <span>Dashboard</span>
                </a>

                <a
                  href="/admin/enquiries"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <MessageSquare size={19} />
                  <span>Enquiries</span>
                </a>

                <a
                  href="/admin/products"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <Package size={19} />
                  <span>Products</span>
                </a>

                <a
                  href="/admin/projects"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <FolderKanban size={19} />
                  <span>Projects</span>
                </a>

              </div>
            </nav>

            {/* Desktop Logout */}
            <div className="shrink-0 border-t border-white/10 p-4">
              <a
                href="/admin/login"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <LogOut size={19} />
                <span>Logout</span>
              </a>
            </div>

          </div>
        </aside>

        {/* =====================================================
            MOBILE OVERLAY
        ===================================================== */}

        {sidebarOpen && (
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-[9998] cursor-default bg-black/60 md:hidden"
            onClick={closeSidebar}
          />
        )}

        {/* =====================================================
            MOBILE SIDEBAR
        ===================================================== */}

        <aside
          className={`fixed left-0 top-0 z-[9999] h-screen w-72 bg-slate-950 text-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >
          <div className="flex h-full w-full flex-col">

            {/* Mobile Sidebar Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-5">

              <div>
                <img
                  src="/images/icon-removebg-preview.png"
                  alt="KVM Home Lift"
                  className="h-14 w-auto object-contain"
                />

                <p className="mt-1 text-xs text-white/50">
                  Home Lift Management
                </p>
              </div>

              {/* Close */}
              <button
                type="button"
                onClick={closeSidebar}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition hover:bg-white/10 active:scale-95"
                aria-label="Close menu"
              >
                <X
                  size={25}
                  strokeWidth={2.5}
                />
              </button>

            </div>

            {/* Mobile Navigation */}
            <nav className="min-h-0 flex-1 overflow-y-auto px-4 py-6">

              <div className="space-y-2">

                <a
                  href="/admin/dashboard"
                  onClick={closeSidebar}
                  className="flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white"
                >
                  <LayoutDashboard size={20} />
                  <span>Dashboard</span>
                </a>

                <a
                  href="/admin/enquiries"
                  onClick={closeSidebar}
                  className="flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white"
                >
                  <MessageSquare size={20} />
                  <span>Enquiries</span>
                </a>

                <a
                  href="/admin/products"
                  onClick={closeSidebar}
                  className="flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white"
                >
                  <Package size={20} />
                  <span>Products</span>
                </a>

                <a
                  href="/admin/projects"
                  onClick={closeSidebar}
                  className="flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white"
                >
                  <FolderKanban size={20} />
                  <span>Projects</span>
                </a>

              </div>

            </nav>
            {/* Mobile Logout */}
            <div className="shrink-0 border-t border-white/10 p-4">

              <a
                href="/admin/login"
                onClick={closeSidebar}
                className="flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </a>

            </div>

          </div>
        </aside>

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <main className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden">

          {/* =================================================
              MOBILE TOP BAR
          ================================================= */}

          <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-700 bg-slate-950 px-4 shadow-sm md:hidden">

            {/* HAMBURGER - LEFT */}
            <button
              type="button"
              onClick={openSidebar}
              className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-xl bg-white text-[#0f172a] shadow-md transition hover:bg-amber-500 hover:text-[#0f172a] active:scale-95"
              aria-label="Open menu"
              aria-expanded={sidebarOpen}
            >
              <Menu
                size={26}
                strokeWidth={2.5}
              />
            </button>

            {/* ADMIN SITE - CENTER */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <span className="whitespace-nowrap text-base font-black uppercase tracking-wide text-white">
                ADMIN
              </span>
            </div>

            {/* MOBILE LOGO - RIGHT */}
            <div className="flex h-16 items-center">
              <img
                src="/images/icon-removebg-preview.png"
                alt="KVM Home Lift"
                className="h-14 w-auto object-contain"
              />
            </div>

          </header>

          {/* =================================================
              PAGE CONTENT
          ================================================= */}

          <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
            {children}
          </div>

        </main>

      </div>
    </div>
  );
}