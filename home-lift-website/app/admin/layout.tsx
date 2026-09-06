"use client";

import {
  useState,
} from "react";

import {
  usePathname,
} from "next/navigation";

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

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [loggingOut, setLoggingOut] =
    useState(false);

  /*
   * ==========================================================
   * LOGIN PAGE
   * ==========================================================
   *
   * Login page should NOT show:
   *
   * - Sidebar
   * - Mobile menu
   * - Admin navigation
   * - Logout button
   */

  const isLoginPage =
    pathname === "/admin/login";

  /*
   * ==========================================================
   * SIDEBAR
   * ==========================================================
   */

  const openSidebar = () => {
    setSidebarOpen(true);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  /*
   * ==========================================================
   * LOGOUT
   * ==========================================================
   *
   * IMPORTANT:
   *
   * We do NOT use:
   *
   * href="/admin/logout"
   *
   * because there is no /admin/logout page.
   *
   * Instead:
   *
   * Logout button
   *      ↓
   * POST /api/auth/logout
   *      ↓
   * Cookie cleared
   *      ↓
   * /admin/login
   */

  const handleLogout = async () => {
    if (loggingOut) {
      return;
    }

    try {
      setLoggingOut(true);

      closeSidebar();

      const response = await fetch(
        "/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        let message =
          "Unable to logout. Please try again.";

        try {
          const data =
            await response.json();

          if (
            data &&
            typeof data.message ===
              "string"
          ) {
            message = data.message;
          }
        } catch {
          // Ignore invalid JSON
        }

        throw new Error(message);
      }

      /*
       * Cookie is cleared by the API.
       *
       * Use a full browser navigation so
       * the proxy checks the new cookie state.
       */

      window.location.replace(
        "/admin/login"
      );
    } catch (error) {
      console.error(
        "Admin logout error:",
        error
      );

      setLoggingOut(false);

      /*
       * If logout fails, stay on the page.
       */
      alert(
        error instanceof Error
          ? error.message
          : "Unable to logout. Please try again."
      );
    }
  };

  /*
   * ==========================================================
   * LOGIN PAGE
   * ==========================================================
   *
   * Do not wrap login page with dashboard UI.
   */

  if (isLoginPage) {
    return <>{children}</>;
  }

  /*
   * ==========================================================
   * NAVIGATION
   * ==========================================================
   */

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
    <div className="flex min-h-screen bg-slate-100">

      {/* =====================================================
          DESKTOP SIDEBAR
      ===================================================== */}

      <aside className="hidden w-72 shrink-0 bg-slate-950 lg:block">

        <div className="flex h-screen flex-col">

          {/* =================================================
              BRAND
          ================================================= */}

          <div className="flex h-20 shrink-0 items-center border-b border-white/10 px-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white">
                <img
                  src="/images/Company og img.jpeg"
                  alt="KVM Home Lift"
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div>

                <p className="text-base font-bold text-white">
                  KVM Admin
                </p>

                <p className="text-xs text-white/40">
                  Home Lift Portal
                </p>

              </div>

            </div>

          </div>

          {/* =================================================
              DESKTOP NAVIGATION
          ================================================= */}

          <nav className="flex-1 overflow-y-auto p-4">

            <div className="space-y-2">

              {navigation.map(
                ({
                  name,
                  href,
                  icon: Icon,
                }) => {
                  const active =
                    pathname === href;

                  return (
                    <a
                      key={href}
                      href={href}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        active
                          ? "bg-amber-500 text-slate-950"
                          : "text-white/60 hover:bg-white/10 hover:text-white"
                      }`}
                    >

                      <Icon size={19} />

                      <span>
                        {name}
                      </span>

                    </a>
                  );
                }
              )}

            </div>

          </nav>

          {/* =================================================
              DESKTOP LOGOUT
          ================================================= */}

          <div className="shrink-0 border-t border-white/10 p-4">

            <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/60 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogOut
                  size={19}
                  className={
                    loggingOut
                      ? "animate-spin"
                      : ""
                  }
                />

                <span>
                  {loggingOut
                    ? "Signing out..."
                    : "Logout"}
                </span>
              </button>

          </div>

        </div>

      </aside>

      {/* =====================================================
          MOBILE OVERLAY
      ===================================================== */}

      {sidebarOpen && (
        <button
          type="button"
          onClick={() => {
            closeSidebar();
            handleLogout();
          }}
          disabled={loggingOut}
          className="flex min-h-[50px] items-center justify-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white/60 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut
            size={20}
            className={
              loggingOut
                ? "animate-spin"
                : ""
            }
          />

          <span>
            {loggingOut
              ? "Signing out..."
              : "Logout"}
          </span>
</button>
      )}

      {/* =====================================================
          MOBILE SIDEBAR
      ===================================================== */}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[85%] max-w-sm transform bg-slate-950 transition-transform duration-300 lg:hidden ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        <div className="flex h-full flex-col">

          {/* =================================================
              MOBILE HEADER
          ================================================= */}

          <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
                <img
                  src="/images/Company og img.jpeg"
                  alt="KVM Home Lift"
                  className="h-full w-full object-contain p-1"
                />
              </div>

              <div>

                <p className="font-bold text-white">
                  KVM Admin
                </p>

                <p className="text-xs text-white/40">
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

              <X size={22} />

            </button>

          </div>

          {/* =================================================
              MOBILE NAVIGATION
          ================================================= */}

          <nav className="flex-1 overflow-y-auto p-4">

            <div className="space-y-2">

              {navigation.map(
                ({
                  name,
                  href,
                  icon: Icon,
                }) => {
                  const active =
                    pathname === href;

                  return (
                    <a
                      key={href}
                      href={href}
                      onClick={closeSidebar}
                      className={`flex min-h-[50px] items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        active
                          ? "bg-amber-500 text-slate-950"
                          : "text-white/60 hover:bg-white/10 hover:text-white"
                      }`}
                    >

                      <Icon size={20} />

                      <span>
                        {name}
                      </span>

                    </a>
                  );
                }
              )}

            </div>

          </nav>

          {/* =================================================
              MOBILE LOGOUT
          ================================================= */}

          <div className="shrink-0 border-t border-white/10 p-4">

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex min-h-[50px] w-full items-center justify-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white/60 transition hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            >

              <LogOut size={20} />

              <span>
                {loggingOut
                  ? "Signing out..."
                  : "Logout"}
              </span>

            </button>

          </div>

        </div>

      </aside>

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="flex min-h-screen min-w-0 flex-1 flex-col">

        {/* ===================================================
            MOBILE TOPBAR
        =================================================== */}

        <header className="flex h-16 shrink-0 items-center border-b border-slate-200 bg-white px-4 lg:hidden">

          <button
            type="button"
            onClick={openSidebar}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100"
          >

            <Menu size={22} />

          </button>

          <div className="ml-3">

            <p className="text-sm font-bold text-slate-950">
              KVM Admin
            </p>

            <p className="text-xs text-slate-400">
              Home Lift Portal
            </p>

          </div>

        </header>

        {/* ===================================================
            PAGE CONTENT
        =================================================== */}

        <div className="min-h-0 flex-1 overflow-auto">
          {children}
        </div>

      </main>

    </div>
  );
}