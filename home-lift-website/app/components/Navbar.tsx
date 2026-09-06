"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Products", href: "#products" },
  { name: "About", href: "#about" },
  { name: "Safety", href: "#safety" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-[9999] w-full bg-slate-950 shadow-lg">

      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ===================================================
            LOGO
        ==================================================== */}

        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src="/images/Company-og-img.jpeg"
            alt="KVM Home Lift"
            className="h-14 w-14 rounded-full border-2 border-white object-contain"
          />
        </a>

        {/* ===================================================
            DESKTOP NAVIGATION
        ==================================================== */}

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-white/80 transition-colors duration-200 hover:text-amber-400"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* ===================================================
            DESKTOP CONSULTATION BUTTON
        ==================================================== */}

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-black transition-all duration-200 hover:bg-amber-400 lg:flex"
        >
          <Phone size={16} />

          <span>
            Free Consultation
          </span>
        </a>

        {/* ===================================================
            MOBILE MENU BUTTON
        ==================================================== */}

        <button
          type="button"
          aria-label={
            open
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={open}
          onClick={() => setOpen((previous) => !previous)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-black transition-all duration-200 hover:bg-amber-400 active:scale-95 lg:hidden"
        >
          {open ? (
            <X
              size={25}
              strokeWidth={2.5}
            />
          ) : (
            <Menu
              size={25}
              strokeWidth={2.5}
            />
          )}
        </button>
      </div>

      {/* =====================================================
          MOBILE MENU OVERLAY
      ====================================================== */}

      {open && (
        <div
          className="fixed inset-0 top-20 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* =====================================================
          MOBILE NAVIGATION
      ====================================================== */}

      {open && (
        <div className="absolute right-0 top-20 w-[80%] max-w-[320px] overflow-hidden rounded-bl-2xl border-l border-t border-white/10 bg-slate-950 shadow-2xl lg:hidden">

          <nav className="flex flex-col px-5 pb-5">

            {/* =================================================
                MOBILE NAV LINKS
            ================================================== */}

            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-base font-semibold text-white transition-colors duration-200 hover:text-amber-400"
              >
                {item.name}
              </a>
            ))}

            {/* =================================================
                MOBILE CONSULTATION BUTTON
            ================================================== */}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-semibold text-black transition-all duration-200 hover:bg-amber-400 active:scale-[0.98]"
            >
              <Phone size={17} />

              <span>
                Free Consultation
              </span>
            </a>

          </nav>

        </div>
      )}

    </header>
  );
}