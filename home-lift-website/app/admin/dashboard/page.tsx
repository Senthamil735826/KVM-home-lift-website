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

/* ============================================================
   TYPES
============================================================ */

type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Site Visit"
  | "Completed";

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

  updatedAt?: string | number | null;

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

/* ============================================================
   DASHBOARD
============================================================ */

export default function Dashboard() {
  /* ============================================================
     STATE
  ============================================================ */

  const [enquiries, setEnquiries] =
    useState<Enquiry[]>([]);

  const [productCount, setProductCount] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

      /* ============================================================
        LOAD DASHBOARD DATA
      ============================================================ */

      const loadDashboardData = useCallback(async () => {
        try {
          setLoading(true);
          setError("");

          /*
          * Fetch each API independently.
          * This prevents one failed request from breaking
          * the entire dashboard.
          */

          const enquiriesResponse = await fetch(
            "/api/enquiries",
            {
              method: "GET",
              cache: "no-store",
              headers: {
                Accept: "application/json",
              },
            }
          );

          /* ======================================================
            ENQUIRIES
          ====================================================== */

          if (!enquiriesResponse.ok) {
            throw new Error(
              `Failed to load enquiries: ${enquiriesResponse.status}`
            );
          }

          const enquiriesData =
            await enquiriesResponse.json();

          if (Array.isArray(enquiriesData)) {
            setEnquiries(enquiriesData);
          } else if (
            Array.isArray(enquiriesData?.enquiries)
          ) {
            setEnquiries(
              enquiriesData.enquiries
            );
          } else if (
            Array.isArray(enquiriesData?.data)
          ) {
            setEnquiries(
              enquiriesData.data
            );
          } else {
            setEnquiries([]);
          }

          /* ======================================================
            PRODUCTS
          ====================================================== */

          const productsResponse = await fetch(
            "/api/products",
            {
              method: "GET",
              cache: "no-store",
              headers: {
                Accept: "application/json",
              },
            }
          );

          if (productsResponse.ok) {
            const productsData =
              await productsResponse.json();

            if (Array.isArray(productsData)) {
              setProductCount(
                productsData.length
              );
            } else if (
              Array.isArray(productsData?.products)
            ) {
              setProductCount(
                productsData.products.length
              );
            } else if (
              Array.isArray(productsData?.data)
            ) {
              setProductCount(
                productsData.data.length
              );
            } else {
              setProductCount(0);
            }
          } else {
            console.error(
              "Failed to load products:",
              productsResponse.status
            );

            setProductCount(0);
          }
        } catch (err) {
          console.error(
            "Dashboard error:",
            err
          );

          /*
          * Keep the existing dashboard data if a
          * temporary fetch failure happens.
          */

          setError(
            "Unable to refresh dashboard data."
          );
        } finally {
          setLoading(false);
        }
      }, []);

  /* ============================================================
      INITIAL LOAD + AUTO REFRESH
    ============================================================ */
      useEffect(() => {
        let isMounted = true;

        const load = async () => {  
          if (!isMounted) return;
          await loadDashboardData();
        };

        load();

        const handleVisibilityChange = () => {
          if (
            document.visibilityState === "visible" &&
            isMounted
          ) {
            load();
          }
        };

        document.addEventListener(
          "visibilitychange",
          handleVisibilityChange
        );

        return () => {
          isMounted = false;

          document.removeEventListener(
            "visibilitychange",
            handleVisibilityChange
          );
        };
      }, [loadDashboardData]);

  /* ============================================================
     COUNTS
  ============================================================ */

  const newLeads =
    enquiries.filter(
      (item) =>
        item.status === "New"
    ).length;

  const siteVisits =
    enquiries.filter(
      (item) =>
        item.status ===
        "Site Visit"
    ).length;

  /* ============================================================
     STATS
  ============================================================ */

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

  /* ============================================================
     GET ENQUIRY DATE
  ============================================================ */

  const getEnquiryDate = (
    enquiry: Enquiry
  ) => {
    return (
      enquiry.createdAt ??
      enquiry.date ??
      enquiry.created_at ??
      enquiry.updatedAt ??
      null
    );
  };

  /* ============================================================
     DATE FORMATTER
  ============================================================ */

  const formatDate = (
    enquiry: Enquiry
  ): string => {
    const rawDate =
      getEnquiryDate(enquiry);

    if (
      rawDate === undefined ||
      rawDate === null ||
      rawDate === ""
    ) {
      return "Date unavailable";
    }

    let date: Date;

    if (
      typeof rawDate === "number"
    ) {
      /*
       * Supports both:
       *
       * seconds
       * milliseconds
       */

      date = new Date(
        rawDate < 10000000000
          ? rawDate * 1000
          : rawDate
      );
    } else {
      let value =
        String(rawDate).trim();

      /*
       * SQL date:
       *
       * 2026-09-05 16:31:37
       */

      if (
        /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(
          value
        )
      ) {
        value =
          value.replace(
            " ",
            "T"
          );
      }

      date = new Date(value);

      /*
       * Date only:
       *
       * 2026-09-05
       */

      if (
        Number.isNaN(
          date.getTime()
        ) &&
        /^\d{4}-\d{2}-\d{2}$/.test(
          value
        )
      ) {
        const [
          year,
          month,
          day,
        ] = value
          .split("-")
          .map(Number);

        date = new Date(
          year,
          month - 1,
          day
        );
      }
    }

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "Date unavailable";
    }

    return date.toLocaleString(
      "en-IN",
      {
        day: "2-digit",

        month: "short",

        year: "numeric",

        hour: "2-digit",

        minute: "2-digit",

        hour12: true,
      }
    );
  };

  /* ============================================================
     RECENT ENQUIRIES

     IMPORTANT:
     Newest enquiry MUST appear first.
  ============================================================ */

  const recentEnquiries =
    [...enquiries]
      .sort((a, b) => {
        const dateA =
          getEnquiryDate(a);

        const dateB =
          getEnquiryDate(b);

        const timeA =
          dateA !== null &&
          dateA !== undefined &&
          dateA !== ""
            ? new Date(
                dateA
              ).getTime()
            : NaN;

        const timeB =
          dateB !== null &&
          dateB !== undefined &&
          dateB !== ""
            ? new Date(
                dateB
              ).getTime()
            : NaN;

        /*
         * If both dates are invalid,
         * use ID as fallback.
         */

        if (
          Number.isNaN(timeA) &&
          Number.isNaN(timeB)
        ) {
          return (
            Number(b.id) -
            Number(a.id)
          );
        }

        /*
         * Invalid dates go to bottom.
         */

        if (
          Number.isNaN(timeA)
        ) {
          return 1;
        }

        if (
          Number.isNaN(timeB)
        ) {
          return -1;
        }

        /*
         * DESCENDING:
         *
         * newest → oldest
         */

        return timeB - timeA;
      })
      .slice(0, 10);

  /* ============================================================
     STATUS STYLE
  ============================================================ */

  const getStatusClass = (
    status?: string
  ) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";

      case "Contacted":
        return "bg-amber-100 text-amber-700";

      case "Site Visit":
        return "bg-green-100 text-green-700";

      case "Completed":
        return "bg-purple-100 text-purple-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  /* ============================================================
     RENDER
  ============================================================ */

  return (
    <div className="min-h-full bg-slate-100">

      {/* ======================================================
          HEADER
      ====================================================== */}

      <header className="border-b border-slate-200 bg-white px-4 py-5 sm:px-6 md:px-10">

        <div className="flex items-center justify-between gap-4">

          <div>

            <p className="text-sm text-slate-500">
              Admin Panel
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
              Dashboard
            </h1>

          </div>

          <button
            type="button"
            onClick={
              loadDashboardData
            }
            disabled={loading}
            className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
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

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="p-4 sm:p-6 md:p-10">

        {/* ====================================================
            WELCOME
        ==================================================== */}

        <section className="rounded-3xl bg-slate-950 p-6 text-white sm:p-8">

          <p className="text-sm font-semibold tracking-wide text-amber-500">
            KVM HOME LIFT
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome, Admin 👋
          </h2>

          <p className="mt-3 text-sm text-white/60 sm:text-base">
            Here&apos;s what&apos;s happening
            with your business today.
          </p>

        </section>

        {/* ====================================================
            STAT BOXES

            MOBILE:
            2 × 2 SQUARE

            DESKTOP:
            4 × 1
        ==================================================== */}

        <section className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:mt-8 lg:grid-cols-4 lg:gap-5">

          {stats.map(
            (stat) => {
              const Icon =
                stat.icon;

              return (
                <div
                  key={
                    stat.title
                  }
                  className="aspect-square rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:aspect-auto sm:p-6"
                >

                  {/* ICON */}

                  <div className="flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 sm:h-12 sm:w-12">

                      <Icon
                        size={20}
                        className="text-amber-600"
                      />

                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-slate-300"
                    />

                  </div>

                  {/* TITLE */}

                  <p className="mt-4 text-xs font-medium text-slate-500 sm:mt-5 sm:text-sm">
                    {stat.title}
                  </p>

                  {/* VALUE */}

                  <p className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                    {loading
                      ? "—"
                      : stat.value}
                  </p>

                </div>
              );
            }
          )}

        </section>

        {/* ====================================================
            ERROR
        ==================================================== */}

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* ====================================================
            RECENT ENQUIRIES
        ==================================================== */}

        <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:mt-8">

          {/* ==================================================
              SECTION HEADER
          ================================================== */}

          <div className="border-b border-slate-200 px-5 py-5 sm:px-6">

            <div className="flex items-center justify-between gap-4">

              <div>

                <h2 className="font-bold text-slate-950">
                  Recent Enquiries
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enquiries received from
                  your website.
                </p>

              </div>

              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 sm:block">
                Auto refresh: 10s
              </span>

            </div>

          </div>

          {/* ==================================================
              LOADING
          ================================================== */}

          {loading ? (

            <div className="px-6 py-16 text-center">

              <RefreshCw
                size={30}
                className="mx-auto animate-spin text-amber-500"
              />

              <p className="mt-4 text-sm text-slate-500">
                Loading enquiries...
              </p>

            </div>

          ) : recentEnquiries.length === 0 ? (

            /* ==================================================
               EMPTY
            ================================================== */

            <div className="px-6 py-16 text-center">

              <MessageSquare
                size={35}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-semibold text-slate-950">
                No enquiries yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Customer enquiries will
                appear here.
              </p>

            </div>

          ) : (

            /* ==================================================
               EXCEL STYLE TABLE
            ================================================== */

            <div className="overflow-x-auto">

              <table className="w-full min-w-[850px]">

                <thead>

                  <tr className="border-b bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">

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
                        key={
                          enquiry.id
                        }
                        className="border-b last:border-0 hover:bg-slate-50"
                      >

                        {/* CUSTOMER */}

                        <td className="px-6 py-5">

                          <p className="font-semibold text-slate-950">
                            {enquiry.name ||
                              "Unknown"}
                          </p>

                          {enquiry.email && (
                            <p className="mt-1 text-xs text-slate-400">
                              {
                                enquiry.email
                              }
                            </p>
                          )}

                        </td>

                        {/* PHONE */}

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {enquiry.phone ||
                            "—"}
                        </td>

                        {/* REQUIREMENT */}

                        <td className="px-6 py-5 text-sm text-slate-700">
                          {enquiry.requirement ||
                            "—"}
                        </td>

                        {/* DATE */}

                        <td className="whitespace-nowrap px-6 py-5 text-sm text-slate-500">
                          {formatDate(
                            enquiry
                          )}
                        </td>

                        {/* STATUS */}

                        <td className="px-6 py-5">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                              enquiry.status
                            )}`}
                          >
                            {enquiry.status ||
                              "New"}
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