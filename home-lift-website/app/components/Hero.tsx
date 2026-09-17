"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  const handleQuoteClick = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleProductsClick = () => {
    const productsSection = document.getElementById("products");

    if (productsSection) {
      productsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-black"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center" />

        <div className="absolute inset-0 bg-black/65" />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 lg:px-8">
        <div className="max-w-3xl">

          {/* Label */}
          <div className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-amber-400">
            <ShieldCheck size={18} />

            Safe • Smart • Reliable
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl">
            KVM Home Lift
            <span className="block text-amber-400">
              For Modern Homes.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
            KVM Home Lift provides premium home lift solutions in Chennai,
            combining safety, comfort, elegant design and reliable service for
            modern homes.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            {/* Get a Free Quote */}
            <button
              type="button"
              onClick={handleQuoteClick}
              className="group relative z-50 inline-flex w-full items-center justify-center gap-3 rounded-full bg-amber-400 px-7 py-4 font-semibold text-black transition-all duration-200 hover:bg-amber-300 active:scale-[0.98] sm:w-auto"
            >
              <span>Get a Free Quote</span>

              <ArrowRight
                size={18}
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {/* Explore Products */}
            <button
              type="button"
              onClick={handleProductsClick}
              className="relative z-50 inline-flex w-full items-center justify-center rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/10 active:scale-[0.98] sm:w-auto">
              Explore Products
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}