"use client";

import Link from "next/link";
import { useState } from "react";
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* ===================================================== */}
      {/* DESKTOP + MOBILE WRAPPER */}
      {/* ===================================================== */}

      <div className="flex min-h-screen">

        {/* ===================================================== */}
        {/* DESKTOP SIDEBAR */}
        {/* ===================================================== */}

        <aside className="hidden w-64 shrink-0 bg-slate-950 text-white md:block">
          <div className="flex h-full min-h-screen flex-col">

            {/* Logo */}
            <div className="border-b border-white/10 px-6 py-6">
              <img
                src="/images/icon-removebg-preview.png"
                alt="KVM Home Lift"
                className="h-16 w-auto object-contain"
              />

              <p className="mt-2 text-xs text-white/50">
                Home Lift Management
              </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 px-4 py-6">

              <Link
                href="/admin/dashboard"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <LayoutDashboard size={19} />
                <span>Dashboard</span>
              </Link>

              <Link
                href="/admin/enquiries"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <MessageSquare size={19} />
                <span>Enquiries</span>
              </Link>

              <Link
                href="/admin/products"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <Package size={19} />
                <span>Products</span>
              </Link>

              <Link
                href="/admin/projects"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <FolderKanban size={19} />
                <span>Projects</span>
              </Link>

            </nav>

            {/* Logout */}
            <div className="border-t border-white/10 p-4">

              <Link
                href="/admin/login"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
              >
                <LogOut size={19} />
                <span>Logout</span>
              </Link>

            </div>

          </div>
        </aside>

        {/* ===================================================== */}
        {/* MOBILE OVERLAY */}
        {/* ===================================================== */}

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-[2px] md:hidden"
            onClick={closeSidebar}
          />
        )}

        {/* ===================================================== */}
        {/* MOBILE SIDEBAR */}
        {/* ===================================================== */}

        <aside
          className={`fixed left-0 top-0 z-[9999] h-screen w-72 bg-slate-950 text-white shadow-2xl transition-transform duration-500 ease-in-out md:hidden ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
        >

          <div className="flex h-full flex-col">

            {/* Mobile Logo */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">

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

              {/* Close Button */}
              <button
                type="button"
                onClick={closeSidebar}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>

            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 space-y-2 px-4 py-6">

              <Link
                href="/admin/dashboard"
                onClick={closeSidebar}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </Link>

              <Link
                href="/admin/enquiries"
                onClick={closeSidebar}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <MessageSquare size={20} />
                <span>Enquiries</span>
              </Link>

              <Link
                href="/admin/products"
                onClick={closeSidebar}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <Package size={20} />
                <span>Products</span>
              </Link>

              <Link
                href="/admin/projects"
                onClick={closeSidebar}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                <FolderKanban size={20} />
                <span>Projects</span>
              </Link>

            </nav>

            {/* Mobile Logout */}
            <div className="border-t border-white/10 p-4">

              <Link
                href="/admin/login"
                onClick={closeSidebar}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </Link>

            </div>

          </div>
        </aside>

        {/* ===================================================== */}
        {/* MAIN CONTENT */}
        {/* ===================================================== */}

        <main className="min-w-0 flex-1">

          {/* ================================================= */}
          {/* MOBILE TOP BAR */}
          {/* ================================================= */}

          <header className="sticky top-0 z-[9997] flex h-16 items-center border-b border-slate-200 bg-white px-4 shadow-sm md:hidden">

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white shadow-md transition-all duration-200 hover:bg-amber-500 hover:text-slate-950 active:scale-95"
              aria-label="Open menu"
            >
              <Menu
                size={26}
                strokeWidth={2.5}
              />
            </button>

            {/* Logo */}
            <div className="ml-3 flex items-center">
              <img
                src="/images/icon-removebg-preview.png"
                alt="KVM Home Lift"
                className="h-10 w-auto object-contain"
              />
            </div>

          </header>

          {/* Page Content */}
          <div>
            {children}
          </div>

        </main>

      </div>
    </div>
  );
}