"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  image: string;
};

const defaultProducts: Product[] = [
  {
    id: 1,
    name: "Home Lift",
    description:
      "Elegant and compact lift solutions designed to bring everyday comfort to your home.",
    status: "Active",
    image: "/images/home3.jpeg",
  },
  {
    id: 2,
    name: "Villa Lift",
    description:
      "Premium residential lift solutions that blend seamlessly with modern villa interiors.",
    status: "Active",
    image: "/images/villa2.jpeg",
  },
  {
    id: 3,
    name: "Residential Lift",
    description:
      "Practical vertical mobility solutions for residential buildings and low-rise spaces.",
    status: "Active",
    image: "/images/residential.jpeg",
  },
];

export default function Products() {
  const [products, setProducts] =
    useState<Product[]>(defaultProducts);

  const [showAll, setShowAll] =
    useState(false);

  const [isAnimating, setIsAnimating] =
    useState(false);

  /* -----------------------------------------
     LOAD PRODUCTS
  ----------------------------------------- */

  const loadProducts = () => {
    try {
      const savedProducts =
        localStorage.getItem("kvm-products");

      if (savedProducts) {
        const parsedProducts =
          JSON.parse(savedProducts);

        if (Array.isArray(parsedProducts)) {
          setProducts(parsedProducts);
        } else {
          setProducts(defaultProducts);
        }
      } else {
        setProducts(defaultProducts);
      }
    } catch (error) {
      console.error(
        "Failed to load products:",
        error
      );

      setProducts(defaultProducts);
    }
  };

  /* -----------------------------------------
     INITIAL LOAD
  ----------------------------------------- */

  useEffect(() => {
    loadProducts();

    const handleStorageChange = () => {
      loadProducts();
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    const handleFocus = () => {
      loadProducts();
    };

    window.addEventListener(
      "focus",
      handleFocus
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      window.removeEventListener(
        "focus",
        handleFocus
      );
    };
  }, []);

  /* -----------------------------------------
     ACTIVE PRODUCTS
  ----------------------------------------- */

  const activeProducts =
    products.filter(
      (product) =>
        product.status === "Active"
    );

  /* -----------------------------------------
     VISIBLE PRODUCTS
  ----------------------------------------- */

  const visibleProducts = showAll
    ? activeProducts
    : activeProducts.slice(0, 3);

  /* -----------------------------------------
     MORE PRODUCTS?
  ----------------------------------------- */

  const hasMoreProducts =
    activeProducts.length > 3;

  /* -----------------------------------------
     CUSTOM SMOOTH SCROLL
     2.2 SECONDS
  ----------------------------------------- */

  const smoothScrollTo = (
    targetY: number,
    duration = 2200
  ) => {
    const startY = window.scrollY;

    const distance =
      targetY - startY;

    const startTime =
      performance.now();

    const easeInOutCubic = (
      t: number
    ) => {
      if (t < 0.5) {
        return 4 * t * t * t;
      }

      return (
        1 -
        Math.pow(-2 * t + 2, 3) /
          2
      );
    };

    const animate = (
      currentTime: number
    ) => {
      const elapsed =
        currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      const easedProgress =
        easeInOutCubic(progress);

      window.scrollTo(
        0,
        startY +
          distance *
            easedProgress
      );

      if (progress < 1) {
        requestAnimationFrame(
          animate
        );
      } else {
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animate);
  };

  /* -----------------------------------------
     MORE PRODUCTS
  ----------------------------------------- */

  const handleMoreProducts = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setShowAll(true);

    setTimeout(() => {
      const element =
        document.getElementById(
          "more-products"
        );

      if (!element) {
        setIsAnimating(false);
        return;
      }

      const targetY =
        element.getBoundingClientRect()
          .top +
        window.scrollY -
        90;

      smoothScrollTo(
        targetY,
        2200
      );
    }, 200);
  };

  /* -----------------------------------------
     SHOW LESS
  ----------------------------------------- */

  const handleShowLess = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setShowAll(false);

    setTimeout(() => {
      const element =
        document.getElementById(
          "products"
        );

      if (!element) {
        setIsAnimating(false);
        return;
      }

      const targetY =
        element.getBoundingClientRect()
          .top +
        window.scrollY -
        80;

      smoothScrollTo(
        targetY,
        2200
      );
    }, 150);
  };

  /* -----------------------------------------
     JSX
  ----------------------------------------- */

  return (
    <section
      id="products"
      className="scroll-mt-24 bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* -------------------------------------
            HEADING
        -------------------------------------- */}

        <div className="max-w-2xl">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Our Solutions
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-950 md:text-5xl">
            Lifts designed around your home.
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Discover residential lift solutions
            combining elegant design, compact
            installation and everyday convenience.
          </p>

        </div>

        {/* -------------------------------------
            EMPTY STATE
        -------------------------------------- */}

        {activeProducts.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50 py-16 text-center">

            <h3 className="text-xl font-bold text-slate-950">
              Products coming soon
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Our lift solutions will be
              updated shortly.
            </p>

          </div>
        )}

        {/* -------------------------------------
            PRODUCTS
        -------------------------------------- */}

        {activeProducts.length > 0 && (
          <>
            <div
              id="more-products"
              className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
            >

              {visibleProducts.map(
                (product) => (
                  <article
                    key={product.id}
                    className="
                      group
                      overflow-hidden
                      rounded-3xl
                      border
                      border-slate-200
                      bg-white
                      shadow-sm
                      transition-all
                      duration-700
                      ease-out
                      hover:-translate-y-1
                      hover:shadow-xl
                    "
                  >

                    {/* IMAGE */}

                    <div className="relative h-80 overflow-hidden">

                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="
                            (max-width: 768px) 100vw,
                            (max-width: 1024px) 50vw,
                            33vw
                          "
                          className="
                            object-cover
                            transition-transform
                            duration-1000
                            ease-out
                            group-hover:scale-105
                          "
                          unoptimized={product.image.startsWith(
                            "data:"
                          )}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-slate-100 text-sm text-slate-400">
                          No Image
                        </div>
                      )}

                    </div>

                    {/* CONTENT */}

                    <div className="p-7">

                      <div className="flex items-center justify-between gap-4">

                        <h3 className="text-2xl font-bold text-slate-950">
                          {product.name}
                        </h3>

                        <ArrowUpRight
                          size={24}
                          className="
                            shrink-0
                            text-amber-600
                            transition-all
                            duration-700
                            ease-out
                            group-hover:translate-x-1
                            group-hover:-translate-y-1
                          "
                        />

                      </div>

                      <p className="mt-4 leading-7 text-slate-600">
                        {product.description}
                      </p>

                    </div>

                  </article>
                )
              )}

            </div>

            {/* ---------------------------------
                MORE PRODUCTS BUTTON
            ---------------------------------- */}

            {hasMoreProducts &&
              !showAll && (
                <div className="mt-14 flex justify-center">

                  <button
                    onClick={
                      handleMoreProducts
                    }
                    disabled={
                      isAnimating
                    }
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      rounded-full
                      bg-slate-950
                      px-8
                      py-4
                      text-sm
                      font-semibold
                      text-white
                      transition-all
                      duration-700
                      ease-out
                      hover:bg-amber-500
                      hover:text-slate-950
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  >

                    <span>
                      {isAnimating
                        ? "Loading Products..."
                        : "More Products"}
                    </span>

                    <ChevronDown
                      size={18}
                      className="
                        transition-transform
                        duration-700
                        ease-out
                        group-hover:translate-y-1
                      "
                    />

                  </button>

                </div>
              )}

            {/* ---------------------------------
                SHOW LESS BUTTON
            ---------------------------------- */}

            {hasMoreProducts &&
              showAll && (
                <div className="mt-14 flex justify-center">

                  <button
                    onClick={
                      handleShowLess
                    }
                    disabled={
                      isAnimating
                    }
                    className="
                      rounded-full
                      border
                      border-slate-300
                      px-8
                      py-4
                      text-sm
                      font-semibold
                      text-slate-700
                      transition-all
                      duration-700
                      ease-out
                      hover:border-amber-500
                      hover:bg-amber-50
                      hover:text-amber-600
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                    "
                  >

                    {isAnimating
                      ? "Please wait..."
                      : "Show Less"}

                  </button>

                </div>
              )}

          </>
        )}

      </div>
    </section>
  );
}