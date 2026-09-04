"use client";

import { useEffect, useState } from "react";
import {
  MessageSquare,
  Users,
  CalendarCheck,
  Package,
  ArrowUpRight,
} from "lucide-react";

type Enquiry = {
  id: number;
  name: string;
  phone: string;
  email?: string;
  requirement: string;
  message?: string;
  status: "New" | "Contacted" | "Site Visit";
};

export default function Dashboard() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    loadDashboardData();

    const handleFocus = () => {
      loadDashboardData();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  const loadDashboardData = () => {
    try {
      const savedEnquiries =
        localStorage.getItem("kvm-enquiries");

      const savedProducts =
        localStorage.getItem("kvm-products");

      if (savedEnquiries) {
        setEnquiries(JSON.parse(savedEnquiries));
      } else {
        setEnquiries([]);
      }

      if (savedProducts) {
        setProductCount(
          JSON.parse(savedProducts).length
        );
      } else {
        setProductCount(0);
      }
    } catch (error) {
      console.error("Dashboard data error:", error);
    }
  };

  const newLeads = enquiries.filter(
    (item) => item.status === "New"
  ).length;

  const siteVisits = enquiries.filter(
    (item) => item.status === "Site Visit"
  ).length;

  const stats = [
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

  return (
    <div className="min-h-screen">

      {/* Header */}
      <header className="border-b bg-white px-6 py-5 md:px-10">
        <p className="text-sm text-slate-500">
          Admin Panel
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-950">
          Dashboard
        </h1>
      </header>

      <div className="p-6 md:p-10">

        {/* Welcome */}
        <div className="rounded-3xl bg-slate-950 p-8 text-white">
          <p className="text-sm text-amber-500">
            KVM HOME LIFT
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Good morning, Admin 👋
          </h2>

          <p className="mt-3 text-white/60">
            Here's what's happening with your business today.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border bg-white p-6"
              >
                <div className="flex items-center justify-between">

                  <div className="rounded-xl bg-amber-100 p-3">
                    <Icon
                      size={22}
                      className="text-amber-600"
                    />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-300"
                  />

                </div>

                <p className="mt-5 text-sm text-slate-500">
                  {stat.title}
                </p>

                <p className="mt-1 text-3xl font-bold">
                  {stat.value}
                </p>

              </div>
            );
          })}

        </div>

        {/* Recent Enquiries */}
        <div className="mt-8 rounded-2xl border bg-white">

          <div className="border-b px-6 py-5">
            <h2 className="font-bold text-slate-950">
              Recent Enquiries
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enquiries received from your website.
            </p>
          </div>

          {enquiries.length === 0 ? (

            <div className="px-6 py-16 text-center">
              <MessageSquare
                size={35}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 font-semibold">
                No enquiries yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Customer enquiries will appear here.
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[750px]">

                <thead>
                  <tr className="border-b bg-slate-50 text-left text-xs uppercase text-slate-500">

                    <th className="px-6 py-4">
                      Customer
                    </th>

                    <th className="px-6 py-4">
                      Phone
                    </th>

                    <th className="px-6 py-4">
                      Email
                    </th>

                    <th className="px-6 py-4">
                      Requirement
                    </th>

                    <th className="px-6 py-4">
                      Status
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {enquiries
                    .slice()
                    .reverse()
                    .slice(0, 10)
                    .map((enquiry) => (

                      <tr
                        key={enquiry.id}
                        className="border-b last:border-0"
                      >

                        <td className="px-6 py-5 font-semibold">
                          {enquiry.name}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {enquiry.phone}
                        </td>

                        <td className="px-6 py-5 text-sm text-slate-500">
                          {enquiry.email || "-"}
                        </td>

                        <td className="px-6 py-5 text-sm">
                          {enquiry.requirement}
                        </td>

                        <td className="px-6 py-5">

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              enquiry.status === "New"
                                ? "bg-blue-100 text-blue-700"
                                : enquiry.status ===
                                  "Contacted"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {enquiry.status}
                          </span>

                        </td>

                      </tr>

                    ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>
    </div>
  );
}