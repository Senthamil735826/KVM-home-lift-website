"use client";

import { useCallback, useEffect, useState } from "react";
import {
  MessageSquare,
  Users,
  CalendarCheck,
  Package,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Site Visit";

type Enquiry = {
  id: number | string;
  name: string;
  phone: string;
  email?: string;
  requirement?: string;
  address?: string;
  message?: string;
  date?: string | number | null;
  createdAt?: string | number | null;
  created_at?: string | number | null;
  status?: EnquiryStatus | string;
};

type Product = {
  id: number;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  image: string;
};

type Stat = {
  title: string;
  value: number;
  icon: typeof MessageSquare;
};

export default function Dashboard() {
  const [enquiries, setEnquiries] =
    useState<Enquiry[]>([]);

  const [productCount, setProductCount] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [greeting, setGreeting] =
    useState("Good morning");

  // =========================================================
  // TIME BASED GREETING
  // =========================================================

  const updateGreeting = useCallback(() => {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 12) {
      setGreeting("Good morning");
    } else if (hour >= 12 && hour < 17) {
      setGreeting("Good afternoon");
    } else if (hour >= 17 && hour < 21) {
      setGreeting("Good evening");
    } else {
      setGreeting("Good night");
    }
  }, []);

  // =========================================================
  // SAFE DATE FORMAT
  // =========================================================

  const formatDate = (
    value?: string | number | null
  ) => {
    if (
      value === undefined ||
      value === null ||
      value === ""
    ) {
      return "—";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "—";
    }

    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // =========================================================
  // LOAD ENQUIRIES
  // =========================================================

  const loadEnquiries = useCallback(async () => {
    try {
      const response = await fetch(
        "/api/enquiries",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to load enquiries"
        );
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setEnquiries(data);
      } else if (
        Array.isArray(data?.enquiries)
      ) {
        setEnquiries(data.enquiries);
      } else if (
        Array.isArray(data?.data)
      ) {
        setEnquiries(data.data);
      } else {
        setEnquiries([]);
      }
    } catch (err) {
      console.error(
        "Enquiry loading error:",
        err
      );

      setError(
        "Unable to load enquiries."
      );

      setEnquiries([]);
    }
  }, []);

  // =========================================================
  // LOAD PRODUCTS
  //
  // IMPORTANT:
  // Your Products page uses localStorage:
  // "kvm-products"
  // =========================================================

  const loadProducts = useCallback(() => {
    try {
      const savedProducts =
        localStorage.getItem(
          "kvm-products"
        );

      if (!savedProducts) {
        setProductCount(0);
        return;
      }

      const products: Product[] =
        JSON.parse(savedProducts);

      if (Array.isArray(products)) {
        setProductCount(products.length);
      } else {
        setProductCount(0);
      }
    } catch (err) {
      console.error(
        "Product loading error:",
        err
      );

      setProductCount(0);
    }
  }, []);

  // =========================================================
  // LOAD EVERYTHING
  // =========================================================

  const loadDashboard = useCallback(
    async () => {
      setLoading(true);

      setError("");

      await loadEnquiries();

      // localStorage is browser-only.
      loadProducts();

      updateGreeting();

      setLoading(false);
    },
    [
      loadEnquiries,
      loadProducts,
      updateGreeting,
    ]
  );

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    loadDashboard();

    // -------------------------------------------------------
    // Refresh every 10 seconds
    // -------------------------------------------------------

    const interval =
      window.setInterval(() => {
        loadDashboard();
      }, 10000);

    // -------------------------------------------------------
    // Product changes from another browser tab
    // -------------------------------------------------------

    const handleStorage = (
      event: StorageEvent
    ) => {
      if (
        event.key === "kvm-products"
      ) {
        loadProducts();
      }

      if (
        event.key === "kvm-enquiries"
      ) {
        loadDashboard();
      }
    };

    // -------------------------------------------------------
    // Refresh when admin comes back to tab
    // -------------------------------------------------------

    const handleFocus = () => {
      loadDashboard();
    };

    window.addEventListener(
      "storage",
      handleStorage
    );

    window.addEventListener(
      "focus",
      handleFocus
    );

    return () => {
      window.clearInterval(interval);

      window.removeEventListener(
        "storage",
        handleStorage
      );

      window.removeEventListener(
        "focus",
        handleFocus
      );
    };
  }, [loadDashboard, loadProducts]);

  // =========================================================
  // COUNTS
  // =========================================================

  const newLeads =
    enquiries.filter(
      (item) =>
        item.status === "New"
    ).length;

  const siteVisits =
    enquiries.filter(
      (item) =>
        item.status === "Site Visit"
    ).length;

  // =========================================================
  // STATS
  // =========================================================

  const stats: Stat[] = [
    {
      title: "Total Enquiries",
      value: enquiries.length,
      icon: MessageSquare,
    },
    {
      title: "New Leads",
      value: newLeads,
      icon: Users,
    },
    {
      title: "Site Visits",
      value: siteVisits,
      icon: CalendarCheck,
    },
    {
      title: "Products",
      value: productCount,
      icon: Package,
    },
  ];

  // =========================================================
  // RECENT ENQUIRIES
  // =========================================================

  const recentEnquiries =
    [...enquiries]
      .sort((a, b) => {
        const dateA =
          new Date(
            a.date ??
              a.createdAt ??
              a.created_at ??
              ""
          ).getTime();

        const dateB =
          new Date(
            b.date ??
              b.createdAt ??
              b.created_at ??
              ""
          ).getTime();

        if (Number.isNaN(dateA)) {
          return 1;
        }

        if (Number.isNaN(dateB)) {
          return -1;
        }

        return dateB - dateA;
      })
      .slice(0, 10);

  // =========================================================
  // STATUS STYLE
  // =========================================================

  const getStatusClass = (
    status?: string
  ) => {
    if (status === "New") {
      return "bg-blue-100 text-blue-700";
    }

    if (status === "Contacted") {
      return "bg-amber-100 text-amber-700";
    }

    if (status === "Site Visit") {
      return "bg-green-100 text-green-700";
    }

    return "bg-slate-100 text-slate-600";
  };

  // =========================================================
  // REFRESH
  // =========================================================

  const handleRefresh = () => {
    loadDashboard();
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-100">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="border-b border-slate-200 bg-white px-4 py-5 sm:px-6 md:px-10">

        <div className="flex items-center justify-between gap-4">

          <div>
            <p className="text-sm text-slate-500">
              Admin Panel
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-950">
              Dashboard
            </h1>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />

            <span className="hidden sm:inline">
              Refresh
            </span>
          </button>

        </div>

      </header>

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <main className="w-full px-4 py-5 sm:px-6 sm:py-6 md:px-10 md:py-10">

        {/* ===================================================
            WELCOME
        ==================================================== */}

        <section className="w-full rounded-2xl bg-slate-950 p-6 text-white sm:rounded-3xl sm:p-8">

          <p className="text-sm font-semibold text-amber-500">
            KVM HOME LIFT
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            {greeting}, Admin 👋
          </h2>

          <p className="mt-3 text-sm leading-6 text-white/60 sm:text-base">
            Here&apos;s what&apos;s happening with your business today.
          </p>

        </section>

        {/* ===================================================
            STAT BOXES
        ==================================================== */}

        <section className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-8 lg:grid-cols-4 lg:gap-5">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="min-h-[145px] rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:min-h-[165px] sm:p-6"
              >

                <div className="flex items-start justify-between">

                  <div className="rounded-xl bg-amber-100 p-3">
                    <Icon
                      size={20}
                      className="text-amber-600"
                    />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-300"
                  />

                </div>

                <p className="mt-4 text-xs font-medium text-slate-500 sm:text-sm">
                  {stat.title}
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                  {stat.value}
                </p>

              </div>
            );
          })}

        </section>

        {/* ===================================================
            ERROR
        ==================================================== */}

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* ===================================================
            RECENT ENQUIRIES
        ==================================================== */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:mt-8">

          {/* Header */}

          <div className="border-b border-slate-200 px-5 py-5 sm:px-6">

            <div className="flex items-center justify-between gap-4">

              <div>

                <h2 className="font-bold text-slate-950">
                  Recent Enquiries
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enquiries received from your website.
                </p>

              </div>

              <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {enquiries.length} total
              </div>

            </div>

          </div>

          {/* Loading */}

          {loading ? (

            <div className="px-6 py-16 text-center">

              <RefreshCw
                size={30}
                className="mx-auto animate-spin text-amber-500"
              />

              <p className="mt-4 text-sm text-slate-500">
                Loading dashboard...
              </p>

            </div>

          ) : recentEnquiries.length === 0 ? (

            /* Empty */

            <div className="px-6 py-16 text-center">

              <MessageSquare
                size={35}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-semibold text-slate-950">
                No enquiries yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Customer enquiries will appear here.
              </p>

            </div>

          ) : (

            /* Table */

            <div className="overflow-x-auto">

              <table className="w-full min-w-[800px]">

                <thead>

                  <tr className="border-b bg-slate-50 text-left text-xs uppercase text-slate-500">

                    <th className="px-6 py-4">
                      Customer
                    </th>

                    <th className="px-6 py-4">
                      Phone
                    </th>

                    <th className="px-6 py-4">
                      Requirement
                    </th>

                    <th className="px-6 py-4">
                      Date
                    </th>

                    <th className="px-6 py-4">
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {recentEnquiries.map(
                    (enquiry) => (

                      <tr
                        key={enquiry.id}
                        className="border-b last:border-0 hover:bg-slate-50"
                      >

                        {/* Customer */}

                        <td className="px-6 py-5">

                          <p className="font-semibold text-slate-950">
                            {enquiry.name || "Unknown"}
                          </p>

                          {enquiry.email && (
                            <p className="mt-1 max-w-[220px] truncate text-xs text-slate-400">
                              {enquiry.email}
                            </p>
                          )}

                        </td>

                        {/* Phone */}

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {enquiry.phone || "—"}
                        </td>

                        {/* Requirement */}

                        <td className="px-6 py-5 text-sm text-slate-700">
                          {enquiry.requirement || "—"}
                        </td>

                        {/* Date */}

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {formatDate(
                            enquiry.date ??
                              enquiry.createdAt ??
                              enquiry.created_at
                          )}
                        </td>

                        {/* Status */}

                        <td className="px-6 py-5">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                              enquiry.status
                            )}`}
                          >
                            {enquiry.status || "New"}
                          </span>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>

    </div>
  );
}