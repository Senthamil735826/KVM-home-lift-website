"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";

type Product = {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  image: string;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [expandedProductId, setExpandedProductId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const loadProducts = useCallback(async () => {
    try {
      const response = await fetch("/api/products", {
        method: "GET",
        cache: "no-store",
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Products API error: ${response.status}`);
      }

      const data: unknown = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid products data received.");
      }

      const validProducts = data.filter(
        (product): product is Product =>
          typeof product === "object" &&
          product !== null &&
          typeof (product as Product).id === "number" &&
          typeof (product as Product).name === "string" &&
          typeof (product as Product).description === "string" &&
          ((product as Product).status === "Active" ||
            (product as Product).status === "Inactive") &&
          typeof (product as Product).image === "string"
      );

      setProducts((previous) => {
        if (JSON.stringify(previous) === JSON.stringify(validProducts)) {
          return previous;
        }

        return validProducts;
      });

      setApiError("");
    } catch (error) {
      console.error("Products API fetch error:", error);
      setApiError(
        error instanceof Error ? error.message : "Unable to load products."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    const handleFocus = () => {
      loadProducts();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadProducts();
      }
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [loadProducts]);

  const activeProducts = products.filter(
    (product) => product.status === "Active"
  );

  const visibleProducts = showAll
    ? activeProducts
    : activeProducts.slice(0, 3);

  const hasMoreProducts = activeProducts.length > 3;

  const isLongDescription = (description: string) =>
    description.length > 150;

  const handleToggleDescription = (id: number) => {
    setExpandedProductId((current) => (current === id ? null : id));
  };

  const handleMoreProducts = () => setShowAll(true);

  const handleShowLessProducts = () => {
    setShowAll(false);
    setExpandedProductId(null);
  };

  return (
    <section
      id="products"
      className="scroll-mt-24 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-600 sm:text-sm">
            Home Lift Solutions
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-4xl md:text-5xl">
            Home Lifts Designed
            <br />
            for Modern Homes.
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            Explore KVM Home Lift residential lift solutions designed for
            safety, comfort, space efficiency and everyday convenience.
            Our home lifts are suitable for modern homes and residential
            properties in Chennai.
          </p>
        </div>

        {/* API Error */}
        {apiError && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
            Unable to load products right now.
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 py-16 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-amber-500" />

            <p className="mt-4 text-sm text-slate-500">
              Loading our home lift solutions...
            </p>
          </div>
        )}

        {/* No Products */}
        {!loading && activeProducts.length === 0 && (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50 py-16 text-center">
            <h3 className="text-xl font-bold text-slate-950">
              Home Lift Solutions Coming Soon
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Our residential lift solutions will be updated shortly.
            </p>
          </div>
        )}

        {/* Products */}
        {!loading && activeProducts.length > 0 && (
          <>
            <div className="mt-10 grid gap-6 sm:mt-12 sm:gap-7 md:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => {
                const isExpanded = expandedProductId === product.id;
                const hasLongDescription = isLongDescription(
                  product.description
                );

                return (
                  <article
                    key={product.id}
                    className="
                      group flex flex-col overflow-hidden rounded-3xl
                      border border-slate-200 bg-white shadow-sm transition-all
                      duration-300 ease-out hover:-translate-y-1 hover:shadow-xl
                    "
                  >
                    {/* Product Image */}
                    <div className="relative h-64 shrink-0 overflow-hidden bg-slate-100 sm:h-80">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={`${product.name} - KVM Home Lift`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          unoptimized={product.image.startsWith("data:")}
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-slate-400">
                          No Image
                        </div>
                      )}
                    </div>

                    {/* Product Content */}
                    <div className="flex flex-col p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="min-w-0 flex-1 text-xl font-bold leading-7 text-slate-950 sm:text-2xl">
                          {product.name}
                        </h3>

                        <ArrowUpRight
                          size={24}
                          className="shrink-0 text-amber-600 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>

                      {/* Description */}
                      <div
                        className={`
                          mt-4 overflow-hidden transition-[max-height] duration-300 ease-in-out
                          ${isExpanded ? "max-h-[1000px]" : "max-h-[84px]"}
                        `}
                      >
                        <p
                          className={`
                            text-sm leading-7 text-slate-600 sm:text-base
                            ${!isExpanded ? "line-clamp-3" : ""}
                          `}
                        >
                          {product.description}
                        </p>
                      </div>

                      {/* More / Back */}
                      <div className="mt-4 flex min-h-[40px] items-center justify-between">
                        {hasLongDescription ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleToggleDescription(product.id)
                            }
                            aria-expanded={isExpanded}
                            className="
                              inline-flex items-center gap-2 rounded-full px-4 py-2
                              text-sm font-semibold text-amber-600 transition-all
                              duration-200 hover:bg-amber-50 active:scale-95
                            "
                          >
                            <span>
                              {isExpanded ? "Back" : "More"}
                            </span>

                            {isExpanded ? (
                              <ChevronUp size={17} />
                            ) : (
                              <ChevronDown size={17} />
                            )}
                          </button>
                        ) : (
                          <span />
                        )}

                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          KVM Home Lift
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* More Products */}
            {hasMoreProducts && !showAll && (
              <div className="mt-10 flex justify-center sm:mt-14">
                <button
                  type="button"
                  onClick={handleMoreProducts}
                  className="
                    group inline-flex min-h-[50px] items-center justify-center
                    gap-3 rounded-full bg-slate-950 px-7 py-3.5 text-sm font-semibold
                    text-white shadow-sm transition-all duration-300 hover:bg-amber-500
                    hover:text-slate-950 active:scale-95 sm:px-8 sm:py-4
                  "
                >
                  <span>More Home Lift Solutions</span>

                  <ChevronDown
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </button>
              </div>
            )}

            {/* Show Less */}
            {hasMoreProducts && showAll && (
              <div className="mt-10 flex justify-center sm:mt-14">
                <button
                  type="button"
                  onClick={handleShowLessProducts}
                  className="
                    group inline-flex min-h-[50px] items-center justify-center
                    gap-3 rounded-full border border-slate-300 bg-white px-7 py-3.5
                    text-sm font-semibold text-slate-700 shadow-sm transition-all
                    duration-300 hover:border-amber-500 hover:bg-amber-50
                    hover:text-amber-600 active:scale-95 sm:px-8 sm:py-4
                  "
                >
                  <ChevronUp
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-1"
                  />

                  <span>Show Less</span>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}