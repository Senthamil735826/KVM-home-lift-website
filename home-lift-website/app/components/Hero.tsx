import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/images/hero.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-amber-400">
            <ShieldCheck size={18} />
            Safe • Smart • Reliable
          </div>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-8xl">
            Elevate
            <span className="block text-amber-400">Your Lifestyle.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
            Premium home lift solutions engineered for modern homes,
            combining safety, comfort, elegant design and reliable service.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-amber-400 px-7 py-4 font-semibold text-black transition hover:bg-amber-300"
            >
              Get a Free Quote
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#products"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-4 font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}