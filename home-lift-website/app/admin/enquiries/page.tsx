"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  Search,
  ChevronDown,
  ChevronUp,
  Printer,
  Share2,
  Trash2,
  MapPin,
  CalendarDays,
  ClipboardList,
} from "lucide-react";

type Enquiry = {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  requirement: string;
  message: string;
  date: string;
  status: "New" | "Contacted" | "Site Visit" | "Completed";
};

export default function Enquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  /* =========================================================
     LOAD ENQUIRIES
  ========================================================= */

  useEffect(() => {
    const loadEnquiries = () => {
      try {
        const saved = localStorage.getItem("kvm-enquiries");

        if (!saved) {
          setEnquiries([]);
          return;
        }

        const parsed: Enquiry[] = JSON.parse(saved);

        /*
          Make sure every enquiry has a date.

          New enquiries should already contain a date
          from the Contact form.

          Older enquiries without a date will use
          "Date unavailable" in the UI.
        */
        setEnquiries(
          parsed.map((enquiry) => ({
            ...enquiry,
            date: enquiry.date || "",
          }))
        );
      } catch (error) {
        console.error("Failed to load enquiries:", error);
        setEnquiries([]);
      }
    };

    // Initial load
    loadEnquiries();

    // Listen for changes from another browser tab
    const handleStorageChange = () => {
      loadEnquiries();
    };

    window.addEventListener("storage", handleStorageChange);

    // Reload when returning to the page
    const handleFocus = () => {
      loadEnquiries();
    };

    window.addEventListener("focus", handleFocus);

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

  /* =========================================================
     SEARCH
  ========================================================= */

  const filteredEnquiries = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) {
      return enquiries;
    }

    return enquiries.filter((enquiry) =>
      [
        enquiry.name,
        enquiry.phone,
        enquiry.email,
        enquiry.address,
        enquiry.requirement,
        enquiry.message,
        enquiry.date,
        enquiry.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [enquiries, search]);

  /* =========================================================
     DELETE
  ========================================================= */

  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) return;

    const updated = enquiries.filter(
      (enquiry) => enquiry.id !== id
    );

    setEnquiries(updated);

    localStorage.setItem(
      "kvm-enquiries",
      JSON.stringify(updated)
    );

    if (expandedId === id) {
      setExpandedId(null);
    }
  };

  /* =========================================================
     PRINT
  ========================================================= */

  const handlePrint = (enquiry: Enquiry) => {
    const printWindow = window.open(
      "",
      "_blank",
      "width=800,height=900"
    );

    if (!printWindow) {
      alert(
        "Please allow pop-ups to print the enquiry."
      );
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>KVM Home Lift - Enquiry</title>

          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
              color: #0f172a;
              line-height: 1.5;
            }

            .header {
              border-bottom: 2px solid #f59e0b;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }

            h1 {
              margin: 0;
              font-size: 26px;
            }

            h2 {
              margin-top: 30px;
              font-size: 18px;
            }

            .label {
              color: #64748b;
              font-size: 13px;
              margin-bottom: 5px;
            }

            .value {
              font-size: 15px;
              margin-bottom: 18px;
            }

            .status {
              display: inline-block;
              padding: 6px 12px;
              border-radius: 20px;
              background: #fef3c7;
              color: #92400e;
              font-size: 12px;
              font-weight: bold;
            }

            .message {
              background: #f8fafc;
              padding: 18px;
              border-radius: 10px;
              line-height: 1.6;
            }

            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              color: #64748b;
              font-size: 12px;
            }
          </style>
        </head>

        <body>

          <div class="header">
            <h1>KVM HOME LIFT</h1>
            <p>Customer Enquiry Details</p>
          </div>

          <div>

            <div class="label">Customer Name</div>
            <div class="value">
              ${enquiry.name}
            </div>

            <div class="label">Phone</div>
            <div class="value">
              ${enquiry.phone}
            </div>

            <div class="label">Email</div>
            <div class="value">
              ${enquiry.email || "Not provided"}
            </div>

            <div class="label">Address</div>
            <div class="value">
              ${enquiry.address || "Not provided"}
            </div>

            <div class="label">Requirement</div>
            <div class="value">
              ${enquiry.requirement || "Not specified"}
            </div>

            <div class="label">Enquiry Date</div>
            <div class="value">
              ${
                enquiry.date ||
                "Date unavailable"
              }
            </div>

            <div class="label">Status</div>

            <div class="value">
              <span class="status">
                ${enquiry.status}
              </span>
            </div>

            <h2>Customer Message</h2>

            <div class="message">
              ${
                enquiry.message ||
                "No additional message."
              }
            </div>

          </div>

          <div class="footer">
            KVM Home Lift — Elevator Manufacturing & Engineering
          </div>

          <script>
            window.onload = function () {
              window.print();
            };
          </script>

        </body>
      </html>
    `);

    printWindow.document.close();
  };

  /* =========================================================
     SHARE
  ========================================================= */

  const handleShare = async (enquiry: Enquiry) => {
    const shareText = `
KVM HOME LIFT - Customer Enquiry

Name: ${enquiry.name}
Phone: ${enquiry.phone}
Email: ${enquiry.email || "Not provided"}
Address: ${enquiry.address || "Not provided"}
Requirement: ${
      enquiry.requirement || "Not specified"
    }
Date: ${enquiry.date || "Date unavailable"}
Status: ${enquiry.status}

Message:
${enquiry.message || "No additional message."}
    `.trim();

    // Native device/browser share
    if (navigator.share) {
      try {
        await navigator.share({
          title: `KVM Enquiry - ${enquiry.name}`,
          text: shareText,
        });

        return;
      } catch {
        return;
      }
    }

    // Clipboard fallback
    try {
      await navigator.clipboard.writeText(
        shareText
      );

      alert(
        "Enquiry details copied. You can paste them into WhatsApp, Email, Messages, etc."
      );
    } catch {
      alert(
        "Sharing is not supported on this browser."
      );
    }
  };

  /* =========================================================
     PHONE
  ========================================================= */

  const cleanPhone = (phone: string) =>
    phone.replace(/\D/g, "");

  /* =========================================================
     DATE
  ========================================================= */

  const displayDate = (date: string) => {
    if (!date) {
      return "Date unavailable";
    }

    return date;
  };

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="border-b bg-white px-6 py-5 md:px-10">

        <p className="text-sm text-slate-500">
          Customer Management
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-950">
          Enquiries
        </h1>

      </header>

      <div className="p-6 md:p-10">

        {/* =================================================
            TOP SECTION
        ================================================= */}

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>

            <h2 className="text-xl font-bold text-slate-950">
              Customer Enquiries
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enquiries submitted through your website.
            </p>

          </div>

          <div className="w-fit rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
            {enquiries.length}{" "}
            {enquiries.length === 1
              ? "Enquiry"
              : "Enquiries"}
          </div>

        </div>

        {/* =================================================
            SEARCH
        ================================================= */}

        <div className="relative mt-7 max-w-md">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search name, phone, email..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
          />

        </div>

        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {enquiries.length === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
              <ClipboardList
                size={28}
                className="text-amber-600"
              />
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-950">
              No enquiries yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              When someone submits the contact form
              on your website, their enquiry will
              appear here automatically.
            </p>

          </div>
        )}

        {/* =================================================
            NO SEARCH RESULTS
        ================================================= */}

        {enquiries.length > 0 &&
          filteredEnquiries.length === 0 && (
            <div className="mt-8 rounded-2xl border bg-white py-14 text-center">

              <Search
                size={28}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-bold">
                No enquiries found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try searching with another name,
                phone number or email.
              </p>

            </div>
          )}

        {/* =================================================
            ENQUIRIES
        ================================================= */}

        <div className="mt-8 space-y-4">

          {filteredEnquiries.map((enquiry) => {

            const isExpanded =
              expandedId === enquiry.id;

            return (
              <div
                key={enquiry.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >

                {/* =================================================
                    MAIN ROW
                ================================================= */}

                <div className="flex flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between md:px-6">

                  {/* Customer */}

                  <button
                    onClick={() =>
                      setExpandedId(
                        isExpanded
                          ? null
                          : enquiry.id
                      )
                    }
                    className="flex min-w-0 flex-1 items-center gap-4 text-left"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-700">
                      {enquiry.name
                        ?.charAt(0)
                        .toUpperCase() || "?"}
                    </div>

                    <div className="min-w-0">

                      <div className="flex items-center gap-2">

                        <h3 className="truncate font-bold text-slate-950">
                          {enquiry.name ||
                            "Unknown Customer"}
                        </h3>

                        {isExpanded ? (
                          <ChevronUp
                            size={18}
                            className="shrink-0 text-slate-400"
                          />
                        ) : (
                          <ChevronDown
                            size={18}
                            className="shrink-0 text-slate-400"
                          />
                        )}

                      </div>

                      <p className="mt-1 truncate text-sm text-slate-500">
                        {enquiry.requirement ||
                          "General enquiry"}
                      </p>

                    </div>

                  </button>

                  {/* =================================================
                      DATE
                  ================================================= */}

                  <div className="flex shrink-0 items-center gap-2 text-sm text-slate-500">

                    <CalendarDays
                      size={16}
                      className="shrink-0 text-amber-500"
                    />

                    <span>
                      {displayDate(enquiry.date)}
                    </span>

                  </div>

                  {/* =================================================
                      STATUS
                  ================================================= */}

                  <span
                    className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      enquiry.status === "New"
                        ? "bg-blue-100 text-blue-700"
                        : enquiry.status ===
                            "Contacted"
                          ? "bg-amber-100 text-amber-700"
                          : enquiry.status ===
                              "Site Visit"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-green-100 text-green-700"
                    }`}
                  >
                    {enquiry.status}
                  </span>

                  {/* =================================================
                      QUICK ACTIONS
                  ================================================= */}

                  <div className="flex gap-2">

                    {/* Call */}

                    <a
                      href={`tel:+91${cleanPhone(
                        enquiry.phone
                      )}`}
                      className="rounded-lg bg-slate-100 p-2.5 text-slate-700 transition hover:bg-slate-200"
                      title="Call"
                    >
                      <Phone size={17} />
                    </a>

                    {/* WhatsApp */}

                    <a
                      href={`https://wa.me/91${cleanPhone(
                        enquiry.phone
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-green-50 p-2.5 text-green-600 transition hover:bg-green-100"
                      title="WhatsApp"
                    >
                      <MessageCircle size={17} />
                    </a>

                    {/* Email */}

                    {enquiry.email && (
                      <a
                        href={`mailto:${enquiry.email}`}
                        className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition hover:bg-blue-100"
                        title="Email"
                      >
                        <Mail size={17} />
                      </a>
                    )}

                  </div>

                </div>

                {/* =================================================
                    EXPANDED DETAILS
                ================================================= */}

                {isExpanded && (
                  <div className="border-t bg-slate-50 px-5 py-6 md:px-8">

                    <div className="grid gap-6 lg:grid-cols-2">

                      {/* =================================================
                          CUSTOMER DETAILS
                      ================================================= */}

                      <div className="rounded-2xl border bg-white p-6">

                        <h3 className="font-bold text-slate-950">
                          Customer Details
                        </h3>

                        <div className="mt-5 space-y-5">

                          {/* Name */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Full Name
                            </p>

                            <p className="mt-1 font-semibold text-slate-900">
                              {enquiry.name ||
                                "Not provided"}
                            </p>

                          </div>

                          {/* Phone */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Phone
                            </p>

                            <a
                              href={`tel:+91${cleanPhone(
                                enquiry.phone
                              )}`}
                              className="mt-1 block font-semibold text-slate-900 hover:text-amber-600"
                            >
                              {enquiry.phone ||
                                "Not provided"}
                            </a>

                          </div>

                          {/* Email */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Email
                            </p>

                            {enquiry.email ? (
                              <a
                                href={`mailto:${enquiry.email}`}
                                className="mt-1 block break-all font-semibold text-slate-900 hover:text-amber-600"
                              >
                                {enquiry.email}
                              </a>
                            ) : (
                              <p className="mt-1 text-slate-400">
                                Not provided
                              </p>
                            )}

                          </div>

                          {/* Address */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Address
                            </p>

                            <div className="mt-1 flex gap-2">

                              <MapPin
                                size={17}
                                className="mt-0.5 shrink-0 text-amber-500"
                              />

                              <p className="font-semibold text-slate-900">
                                {enquiry.address ||
                                  "Not provided"}
                              </p>

                            </div>

                          </div>

                        </div>

                      </div>

                      {/* =================================================
                          ENQUIRY DETAILS
                      ================================================= */}

                      <div className="rounded-2xl border bg-white p-6">

                        <h3 className="font-bold text-slate-950">
                          Enquiry Details
                        </h3>

                        <div className="mt-5 space-y-5">

                          {/* Requirement */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Requirement
                            </p>

                            <p className="mt-1 font-semibold text-amber-600">
                              {enquiry.requirement ||
                                "Not specified"}
                            </p>

                          </div>

                          {/* Date */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Enquiry Date
                            </p>

                            <div className="mt-1 flex items-center gap-2">

                              <CalendarDays
                                size={16}
                                className="text-amber-500"
                              />

                              <p className="font-semibold text-slate-900">
                                {displayDate(
                                  enquiry.date
                                )}
                              </p>

                            </div>

                          </div>

                          {/* Status */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Status
                            </p>

                            <span className="mt-1 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                              {enquiry.status}
                            </span>

                          </div>

                          {/* Message */}

                          <div>

                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Customer Message
                            </p>

                            <div className="mt-2 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                              {enquiry.message ||
                                "No additional message provided."}
                            </div>

                          </div>

                        </div>

                      </div>

                    </div>

                    {/* =================================================
                        BOTTOM ACTIONS
                    ================================================= */}

                    <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center">

                      <p className="text-xs text-slate-400">

                        Enquiry received on{" "}

                        <span className="font-semibold text-slate-500">
                          {displayDate(
                            enquiry.date
                          )}
                        </span>

                      </p>

                      <div className="flex flex-wrap gap-2">

                        {/* Print */}

                        <button
                          onClick={() =>
                            handlePrint(enquiry)
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                        >
                          <Printer size={16} />
                          Print
                        </button>

                        {/* Share */}

                        <button
                          onClick={() =>
                            handleShare(enquiry)
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
                        >
                          <Share2 size={16} />
                          Share
                        </button>

                        {/* Delete */}

                        <button
                          onClick={() =>
                            handleDelete(
                              enquiry.id
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>
                )}

              </div>
            );
          })}

        </div>

      </div>
    </div>
  );
}