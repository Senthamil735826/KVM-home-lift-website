"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  MessageSquare,
  Printer,
  Share2,
  Trash2,
  User,
  ClipboardList,
  X,
  Copy,
  Send,
} from "lucide-react";

type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Site Visit"
  | "Completed";

type Enquiry = {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  requirement: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
};

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    "All" | EnquiryStatus
  >("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [shareEnquiryData, setShareEnquiryData] =
    useState<Enquiry | null>(null);

  /* =========================================================
     LOAD ENQUIRIES
  ========================================================= */

  const loadEnquiries = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/enquiries", {
        method: "GET",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Failed to load enquiries");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid enquiry data");
      }

      const sortedData = [...data].sort(
        (a: Enquiry, b: Enquiry) =>
          getTimestamp(b.createdAt) -
          getTimestamp(a.createdAt)
      );

      setEnquiries(sortedData);
    } catch (err) {
      console.error("Load enquiries error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Failed to load enquiries."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  /* =========================================================
     DATE / TIME HANDLING
     
     IMPORTANT:
     Database timestamps are normally UTC.
     Convert them explicitly to Asia/Kolkata.
  ========================================================= */

  const parseDate = (date: string | Date | null | undefined) => {
    if (!date) {
      return null;
    }

    if (date instanceof Date) {
      return Number.isNaN(date.getTime())
        ? null
        : date;
    }

    let value = String(date).trim();

    if (!value) {
      return null;
    }

    /*
     * If the timestamp has no timezone information,
     * treat it as UTC.
     *
     * Example:
     * 2026-09-07T06:50:00
     *
     * becomes:
     * 2026-09-07T06:50:00Z
     *
     * Then it correctly converts to:
     * 12:20 PM IST
     */
    const hasTimezone =
      /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value);

    if (
      !hasTimezone &&
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)
    ) {
      value = `${value}Z`;
    }

    const parsed = new Date(value);

    if (Number.isNaN(parsed.getTime())) {
      return null;
    }

    return parsed;
  };

  const getTimestamp = (
    date: string | Date | null | undefined
  ) => {
    const parsed = parseDate(date);

    return parsed ? parsed.getTime() : 0;
  };

  /* =========================================================
     FULL DATE + TIME
  ========================================================= */

  const formatDate = (
    date: string | Date | null | undefined
  ) => {
    const parsedDate = parseDate(date);

    if (!parsedDate) {
      return "Date unavailable";
    }

    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(parsedDate);
  };

  /* =========================================================
     DATE ONLY
  ========================================================= */

  const formatDateOnly = (
    date: string | Date | null | undefined
  ) => {
    const parsedDate = parseDate(date);

    if (!parsedDate) {
      return "Date unavailable";
    }

    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(parsedDate);
  };

  /* =========================================================
     TIME ONLY - IST
  ========================================================= */

  const formatTimeOnly = (
    date: string | Date | null | undefined
  ) => {
    const parsedDate = parseDate(date);

    if (!parsedDate) {
      return "";
    }

    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(parsedDate);
  };

  /* =========================================================
     FILTER
  ========================================================= */

  const filteredEnquiries = enquiries
    .filter((enquiry) => {
      const searchValue = search
        .toLowerCase()
        .trim();

      const matchesSearch =
        searchValue === "" ||
        enquiry.name
          .toLowerCase()
          .includes(searchValue) ||
        enquiry.phone
          .toLowerCase()
          .includes(searchValue) ||
        (enquiry.email || "")
          .toLowerCase()
          .includes(searchValue) ||
        (enquiry.requirement || "")
          .toLowerCase()
          .includes(searchValue) ||
        (enquiry.address || "")
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        enquiry.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort(
      (a, b) =>
        getTimestamp(b.createdAt) -
        getTimestamp(a.createdAt)
    );

  /* =========================================================
     DELETE
  ========================================================= */

  const deleteEnquiry = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/enquiries?id=${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete enquiry");
      }

      setEnquiries((previous) =>
        previous.filter(
          (item) => item.id !== id
        )
      );

      setExpandedId(null);
    } catch (err) {
      console.error(
        "Delete enquiry error:",
        err
      );

      alert(
        err instanceof Error
          ? err.message
          : "Failed to delete enquiry."
      );
    }
  };

  /* =========================================================
     UPDATE STATUS
  ========================================================= */

  const updateStatus = async (
    id: number,
    status: EnquiryStatus
  ) => {
    try {
      const response = await fetch(
        "/api/enquiries",
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id,
            status,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to update status"
        );
      }

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === id
            ? {
                ...item,
                status,
              }
            : item
        )
      );
    } catch (err) {
      console.error(
        "Status update error:",
        err
      );

      alert(
        err instanceof Error
          ? err.message
          : "Failed to update status."
      );
    }
  };

  /* =========================================================
     PRINT
  ========================================================= */

  const printEnquiry = (
    enquiry: Enquiry
  ) => {
    const printWindow = window.open(
      "",
      "_blank",
      "width=800,height=900"
    );

    if (!printWindow) {
      alert(
        "Please allow popups to print the enquiry."
      );
      return;
    }

    const date = formatDate(
      enquiry.createdAt
    );

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>KVM Home Lift - Enquiry</title>

        <style>
          body {
            font-family: Arial, Helvetica, sans-serif;
            padding: 40px;
            color: #111827;
          }

          h1 {
            margin-bottom: 5px;
          }

          .subtitle {
            color: #64748b;
            margin-bottom: 30px;
          }

          .row {
            display: flex;
            border-bottom: 1px solid #e5e7eb;
            padding: 12px 0;
          }

          .label {
            width: 160px;
            font-weight: bold;
          }

          .value {
            flex: 1;
          }

          .status {
            display: inline-block;
            padding: 5px 12px;
            border-radius: 20px;
            background: #fef3c7;
            color: #92400e;
          }

          .message {
            white-space: pre-wrap;
            line-height: 1.6;
          }

          @media print {
            body {
              padding: 20px;
            }
          }
        </style>
      </head>

      <body>

        <h1>KVM HOME LIFT</h1>

        <div class="subtitle">
          Customer Enquiry
        </div>

        <div class="row">
          <div class="label">Customer</div>
          <div class="value">
            ${escapeHtml(enquiry.name)}
          </div>
        </div>

        <div class="row">
          <div class="label">Phone</div>
          <div class="value">
            ${escapeHtml(enquiry.phone)}
          </div>
        </div>

        <div class="row">
          <div class="label">Email</div>
          <div class="value">
            ${escapeHtml(
              enquiry.email || "-"
            )}
          </div>
        </div>

        <div class="row">
          <div class="label">Requirement</div>
          <div class="value">
            ${escapeHtml(
              enquiry.requirement || "-"
            )}
          </div>
        </div>

        <div class="row">
          <div class="label">Address</div>
          <div class="value">
            ${escapeHtml(
              enquiry.address || "-"
            )}
          </div>
        </div>

        <div class="row">
          <div class="label">Date</div>
          <div class="value">
            ${escapeHtml(date)}
          </div>
        </div>

        <div class="row">
          <div class="label">Status</div>

          <div class="value">
            <span class="status">
              ${escapeHtml(
                enquiry.status
              )}
            </span>
          </div>
        </div>

        <div style="margin-top:25px;">
          <strong>Message</strong>

          <p class="message">
            ${escapeHtml(
              enquiry.message || "-"
            )}
          </p>
        </div>

      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    setTimeout(() => {
      printWindow.print();
    }, 300);
  };

  /* =========================================================
     SHARE TEXT
  ========================================================= */

  const getShareText = (
    enquiry: Enquiry
  ) => {
    return `
KVM HOME LIFT - Customer Enquiry

Customer: ${enquiry.name}
Phone: ${enquiry.phone}
Email: ${enquiry.email || "Not provided"}
Requirement: ${
      enquiry.requirement ||
      "Not specified"
    }
Address: ${
      enquiry.address ||
      "Not provided"
    }
Date: ${formatDate(
      enquiry.createdAt
    )}
Status: ${enquiry.status}

Message:
${
  enquiry.message ||
  "No additional message."
}
    `.trim();
  };

  /* =========================================================
     OPEN SHARE
  ========================================================= */

  const handleShare = (
    enquiry: Enquiry
  ) => {
    setShareEnquiryData(enquiry);
  };

  /* =========================================================
     WHATSAPP
  ========================================================= */

  const shareWhatsApp = () => {
    if (!shareEnquiryData) {
      return;
    }

    const text = getShareText(
      shareEnquiryData
    );

    const url =
      `https://wa.me/?text=${encodeURIComponent(
        text
      )}`;

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =========================================================
     TELEGRAM
  ========================================================= */

  const shareTelegram = () => {
    if (!shareEnquiryData) {
      return;
    }

    const text = getShareText(
      shareEnquiryData
    );

    const url =
      `https://t.me/share/url?text=${encodeURIComponent(
        text
      )}`;

    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );
  };

  /* =========================================================
     EMAIL
  ========================================================= */

  const shareEmail = () => {
    if (!shareEnquiryData) {
      return;
    }

    const text = getShareText(
      shareEnquiryData
    );

    const subject =
      `KVM Home Lift Enquiry - ${shareEnquiryData.name}`;

    const url =
      `mailto:?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(text)}`;

    window.location.href = url;
  };

  /* =========================================================
     NATIVE SHARE
  ========================================================= */

  const nativeShare = async () => {
    if (!shareEnquiryData) {
      return;
    }

    if (
      typeof navigator ===
        "undefined" ||
      typeof navigator.share !==
        "function"
    ) {
      alert(
        "Native sharing is not supported on this device."
      );

      return;
    }

    try {
      const text = getShareText(
        shareEnquiryData
      );

      await navigator.share({
        title:
          `KVM Home Lift - ${shareEnquiryData.name}`,
        text,
      });

      setShareEnquiryData(null);
    } catch (err) {
      console.log(
        "Native share cancelled:",
        err
      );
    }
  };

  /* =========================================================
     COPY
  ========================================================= */

  const copyShareText = async () => {
    if (!shareEnquiryData) {
      return;
    }

    const text = getShareText(
      shareEnquiryData
    );

    try {
      if (
        typeof navigator !==
          "undefined" &&
        navigator.clipboard &&
        typeof navigator.clipboard
          .writeText === "function"
      ) {
        await navigator.clipboard.writeText(
          text
        );

        alert(
          "Enquiry details copied successfully."
        );

        return;
      }

      const textarea =
        document.createElement(
          "textarea"
        );

      textarea.value = text;
      textarea.style.position =
        "fixed";
      textarea.style.left =
        "-9999px";
      textarea.style.top = "0";

      document.body.appendChild(
        textarea
      );

      textarea.focus();
      textarea.select();

      const copied =
        document.execCommand(
          "copy"
        );

      document.body.removeChild(
        textarea
      );

      if (copied) {
        alert(
          "Enquiry details copied successfully."
        );
      } else {
        alert(
          "Unable to copy enquiry details."
        );
      }
    } catch (err) {
      console.error(
        "Copy error:",
        err
      );

      alert(
        "Unable to copy enquiry details."
      );
    }
  };

  /* =========================================================
     CLOSE SHARE
  ========================================================= */

  const closeShare = () => {
    setShareEnquiryData(null);
  };

  /* =========================================================
     STATUS STYLE
  ========================================================= */

  const getStatusClass = (
    status: EnquiryStatus
  ) => {
    if (status === "New") {
      return "bg-blue-100 text-blue-700";
    }

    if (status === "Contacted") {
      return "bg-amber-100 text-amber-700";
    }

    return "bg-green-100 text-green-700";
  };

  /* =========================================================
     PHONE
  ========================================================= */

  const cleanPhone = (
    phone: string
  ) => phone.replace(/\D/g, "");

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="min-h-full bg-slate-100">

      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6 md:px-10">
        <div className="flex items-center justify-between gap-4">

          <div>
            <p className="text-sm font-medium text-slate-500">
              Customer Management
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-950">
              Enquiries
            </h1>
          </div>

          <button
            type="button"
            onClick={loadEnquiries}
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

      {/* CONTENT */}

      <div className="p-5 sm:p-6 md:p-10">

        {/* SEARCH + FILTER */}

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 md:flex-row">

            <div className="relative flex-1">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search customer, phone, email..."
                className="min-h-[46px] w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              />

            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value as
                    | "All"
                    | EnquiryStatus
                )
              }
              className="min-h-[46px] rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none focus:border-amber-500"
            >
              <option value="All">
                All Status
              </option>

              <option value="New">
                New
              </option>

              <option value="Contacted">
                Contacted
              </option>

              <option value="Site Visit">
                Site Visit
              </option>

              <option value="Completed">
                Completed
              </option>
            </select>

          </div>

        </div>

        {/* ERROR */}

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* LOADING */}

        {loading ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">

            <RefreshCw
              size={32}
              className="mx-auto animate-spin text-amber-500"
            />

            <p className="mt-4 text-sm text-slate-500">
              Loading enquiries...
            </p>

          </div>

        ) : filteredEnquiries.length ===
          0 ? (

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">

            <MessageSquare
              size={40}
              className="mx-auto text-slate-300"
            />

            <h2 className="mt-4 text-lg font-bold text-slate-950">
              No enquiries found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Customer enquiries will appear here.
            </p>

          </div>

        ) : (

          /* ENQUIRY LIST */

          <div className="mt-6 space-y-4">

            {filteredEnquiries.map(
              (enquiry) => {
                const isExpanded =
                  expandedId ===
                  enquiry.id;

                return (
                  <div
                    key={enquiry.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                  >

                    {/* ENQUIRY BAR */}

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(
                          isExpanded
                            ? null
                            : enquiry.id
                        )
                      }
                      className="flex min-h-[76px] w-full items-center gap-4 px-4 py-4 text-left transition hover:bg-slate-50 sm:px-6"
                    >

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white">
                        <User size={20} />
                      </div>

                      <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <h2 className="truncate font-bold text-slate-950">
                            {enquiry.name}
                          </h2>

                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClass(
                              enquiry.status
                            )}`}
                          >
                            {enquiry.status}
                          </span>

                        </div>

                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">

                          <span>
                            {enquiry.phone}
                          </span>

                          <span>
                            {enquiry.requirement}
                          </span>

                        </div>

                      </div>

                      {/* DATE */}

                      <div className="hidden text-right sm:block">

                        <p className="text-xs text-slate-400">
                          {formatDateOnly(
                            enquiry.createdAt
                          )}
                        </p>

                        <p className="mt-1 text-xs font-medium text-slate-500">
                          {formatTimeOnly(
                            enquiry.createdAt
                          )}
                        </p>

                      </div>

                      <ChevronDown
                        size={20}
                        className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                          isExpanded
                            ? "rotate-180"
                            : ""
                        }`}
                      />

                    </button>

                    {/* DETAILS */}

                    {isExpanded && (
                      <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-6">

                        {/* INFORMATION GRID */}

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                          {/* CUSTOMER */}

                          <div className="rounded-xl bg-white p-4 shadow-sm">

                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              <User size={15} />
                              Customer
                            </div>

                            <p className="mt-2 font-semibold text-slate-950">
                              {enquiry.name}
                            </p>

                          </div>

                          {/* PHONE */}

                          <div className="rounded-xl bg-white p-4 shadow-sm">

                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              <Phone size={15} />
                              Phone
                            </div>

                            <a
                              href={`tel:${cleanPhone(
                                enquiry.phone
                              )}`}
                              className="mt-2 block font-semibold text-slate-950 hover:text-amber-600"
                            >
                              {enquiry.phone}
                            </a>

                          </div>

                          {/* EMAIL */}

                          <div className="rounded-xl bg-white p-4 shadow-sm">

                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              <Mail size={15} />
                              Email
                            </div>

                            {enquiry.email ? (
                              <a
                                href={`mailto:${enquiry.email}`}
                                className="mt-2 block break-all font-semibold text-slate-950 hover:text-amber-600"
                              >
                                {enquiry.email}
                              </a>
                            ) : (
                              <p className="mt-2 font-semibold text-slate-950">
                                -
                              </p>
                            )}

                          </div>

                          {/* REQUIREMENT */}

                          <div className="rounded-xl bg-white p-4 shadow-sm">

                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              <ClipboardList size={15} />
                              Requirement
                            </div>

                            <p className="mt-2 font-semibold text-slate-950">
                              {enquiry.requirement}
                            </p>

                          </div>

                          {/* DATE */}

                          <div className="rounded-xl bg-white p-4 shadow-sm">

                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                              <CalendarDays size={15} />
                              Submitted
                            </div>

                            <p className="mt-2 font-semibold text-slate-950">
                              {formatDate(
                                enquiry.createdAt
                              )}
                            </p>

                          </div>

                          {/* STATUS */}

                          <div className="rounded-xl bg-white p-4 shadow-sm">

                            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Status
                            </div>

                            <select
                              value={
                                enquiry.status
                              }
                              onChange={(e) =>
                                updateStatus(
                                  enquiry.id,
                                  e.target
                                    .value as EnquiryStatus
                                )
                              }
                              className="mt-2 min-h-[40px] w-full rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                            >

                              <option value="New">
                                New
                              </option>

                              <option value="Contacted">
                                Contacted
                              </option>

                              <option value="Site Visit">
                                Site Visit
                              </option>

                              <option value="Completed">
                                Completed
                              </option>

                            </select>

                          </div>

                        </div>

                        {/* ADDRESS */}

                        <div className="mt-4 rounded-xl bg-white p-4 shadow-sm">

                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <MapPin size={15} />
                            Address
                          </div>

                          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                            {enquiry.address ||
                              "-"}
                          </p>

                        </div>

                        {/* MESSAGE */}

                        <div className="mt-4 rounded-xl bg-white p-4 shadow-sm">

                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            <MessageSquare size={15} />
                            Message
                          </div>

                          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                            {enquiry.message ||
                              "-"}
                          </p>

                        </div>

                        {/* ACTIONS */}

                        <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:flex-wrap">

                          {/* CALL */}

                          <a
                            href={`tel:${cleanPhone(
                              enquiry.phone
                            )}`}
                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950"
                          >
                            <Phone size={17} />
                            <span>Call</span>
                          </a>

                          {/* EMAIL */}

                          {enquiry.email && (
                            <a
                              href={`mailto:${enquiry.email}`}
                              className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                            >
                              <Mail size={17} />
                              <span>Email</span>
                            </a>
                          )}

                          {/* PRINT */}

                          <button
                            type="button"
                            onClick={() =>
                              printEnquiry(
                                enquiry
                              )
                            }
                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                          >
                            <Printer size={17} />
                            <span>Print</span>
                          </button>

                          {/* SHARE */}

                          <button
                            type="button"
                            onClick={() =>
                              handleShare(
                                enquiry
                              )
                            }
                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                          >
                            <Share2 size={17} />
                            <span>Share</span>
                          </button>

                          {/* DELETE */}

                          <button
                            type="button"
                            onClick={() =>
                              deleteEnquiry(
                                enquiry.id
                              )
                            }
                            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                          >
                            <Trash2 size={17} />
                            <span>Delete</span>
                          </button>

                        </div>

                      </div>
                    )}

                  </div>
                );
              }
            )}

          </div>
        )}

      </div>

      {/* =====================================================
          SHARE MODAL
      ===================================================== */}

      {shareEnquiryData && (
        <div
          className="fixed inset-0 z-[99999] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={closeShare}
        >

          <div
            className="w-full max-w-md overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* HEADER */}

            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5 sm:px-6">

              <div>

                <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
                  KVM HOME LIFT
                </p>

                <h2 className="mt-1 text-lg font-bold text-slate-950">
                  Share Enquiry
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {shareEnquiryData.name}
                </p>

              </div>

              <button
                type="button"
                onClick={closeShare}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200 active:scale-95"
                aria-label="Close share menu"
              >
                <X size={20} />
              </button>

            </div>

            {/* SHARE OPTIONS */}

            <div className="space-y-3 p-5 sm:p-6">

              {/* WHATSAPP */}

              <button
                type="button"
                onClick={shareWhatsApp}
                className="flex min-h-[58px] w-full items-center gap-4 rounded-2xl bg-green-50 px-4 text-left transition hover:bg-green-100 active:scale-[0.99]"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500 text-white">
                  <Send size={20} />
                </div>

                <div>
                  <p className="font-bold text-slate-950">
                    WhatsApp
                  </p>

                  <p className="text-xs text-slate-500">
                    Send enquiry details on WhatsApp
                  </p>
                </div>

              </button>

              {/* EMAIL */}

              <button
                type="button"
                onClick={shareEmail}
                className="flex min-h-[58px] w-full items-center gap-4 rounded-2xl bg-blue-50 px-4 text-left transition hover:bg-blue-100 active:scale-[0.99]"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500 text-white">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="font-bold text-slate-950">
                    Email
                  </p>

                  <p className="text-xs text-slate-500">
                    Share enquiry through email
                  </p>
                </div>

              </button>

              {/* TELEGRAM */}

              <button
                type="button"
                onClick={shareTelegram}
                className="flex min-h-[58px] w-full items-center gap-4 rounded-2xl bg-sky-50 px-4 text-left transition hover:bg-sky-100 active:scale-[0.99]"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-white">
                  <Send size={20} />
                </div>

                <div>
                  <p className="font-bold text-slate-950">
                    Telegram
                  </p>

                  <p className="text-xs text-slate-500">
                    Send enquiry through Telegram
                  </p>
                </div>

              </button>

              {/* NATIVE SHARE */}

              {typeof navigator !==
                "undefined" &&
                typeof navigator.share ===
                  "function" && (

                <button
                  type="button"
                  onClick={nativeShare}
                  className="flex min-h-[58px] w-full items-center gap-4 rounded-2xl bg-amber-50 px-4 text-left transition hover:bg-amber-100 active:scale-[0.99]"
                >

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                    <Share2 size={20} />
                  </div>

                  <div>
                    <p className="font-bold text-slate-950">
                      More Apps
                    </p>

                    <p className="text-xs text-slate-500">
                      Use your device's share menu
                    </p>
                  </div>

                </button>
              )}

              {/* COPY */}

              <button
                type="button"
                onClick={copyShareText}
                className="flex min-h-[58px] w-full items-center gap-4 rounded-2xl bg-slate-50 px-4 text-left transition hover:bg-slate-100 active:scale-[0.99]"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white">
                  <Copy size={20} />
                </div>

                <div>
                  <p className="font-bold text-slate-950">
                    Copy Details
                  </p>

                  <p className="text-xs text-slate-500">
                    Copy complete enquiry information
                  </p>
                </div>

              </button>

            </div>

            {/* CANCEL */}

            <div className="border-t border-slate-200 p-5 sm:p-6">

              <button
                type="button"
                onClick={closeShare}
                className="min-h-[48px] w-full rounded-xl bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-slate-800 active:scale-[0.99]"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHtml(
  value: string
) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}