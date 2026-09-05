"use client";

import { useState } from "react";
import {
  User,
  Building2,
  Shield,
  Bell,
  Save,
  Eye,
  EyeOff,
  LogOut,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
} from "lucide-react";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");

  const [saved, setSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@kvmhomelift.com",
    phone: "",
  });

  const [company, setCompany] = useState({
    name: "KVM Home Lift",
    phone: "",
    email: "",
    address: "",
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState({
    newEnquiry: true,
    siteVisit: true,
  });

  const handleSave = () => {
    // Temporary local save.
    // Later we can connect this to your database/API.
    localStorage.setItem(
      "kvm-admin-profile",
      JSON.stringify(profile)
    );

    localStorage.setItem(
      "kvm-company-settings",
      JSON.stringify(company)
    );

    localStorage.setItem(
      "kvm-notifications",
      JSON.stringify(notifications)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const sections = [
    {
      id: "profile",
      title: "Admin Profile",
      description: "Manage your admin account",
      icon: User,
    },
    {
      id: "company",
      title: "Company",
      description: "Manage company information",
      icon: Building2,
    },
    {
      id: "security",
      title: "Security",
      description: "Manage password and security",
      icon: Shield,
    },
    {
      id: "notifications",
      title: "Notifications",
      description: "Manage notification preferences",
      icon: Bell,
    },
  ];

  return (
    <div className="min-h-full bg-slate-100 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="mx-auto max-w-7xl">

        <div className="mb-6">

          <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">
            Settings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your KVM Home Lift admin settings.
          </p>

        </div>

        {/* =====================================================
            SETTINGS LAYOUT
        ===================================================== */}

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">

          {/* =================================================
              SETTINGS SIDEBAR
          ================================================= */}

          <div className="h-fit rounded-2xl bg-white p-3 shadow-sm">

            <div className="space-y-1">

              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() =>
                      setActiveSection(section.id)
                    }
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                      active
                        ? "bg-slate-950 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                    }`}
                  >

                    <Icon size={20} />

                    <div className="min-w-0">

                      <p className="text-sm font-bold">
                        {section.title}
                      </p>

                      <p
                        className={`mt-0.5 text-xs ${
                          active
                            ? "text-white/60"
                            : "text-slate-400"
                        }`}
                      >
                        {section.description}
                      </p>

                    </div>

                  </button>
                );
              })}

            </div>

            {/* Logout */}

            <div className="mt-3 border-t border-slate-200 pt-3">

              <a
                href="/admin/login"
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
              >
                <LogOut size={20} />
                Logout
              </a>

            </div>

          </div>

          {/* =================================================
              SETTINGS CONTENT
          ================================================= */}

          <div className="rounded-2xl bg-white shadow-sm">

            {/* ===============================================
                PROFILE
            =============================================== */}

            {activeSection === "profile" && (
              <div className="p-5 sm:p-7">

                <div className="mb-6">

                  <h2 className="text-xl font-bold text-slate-950">
                    Admin Profile
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Update your administrator account details.
                  </p>

                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Name */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Admin Name
                    </label>

                    <div className="relative">

                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            name: e.target.value,
                          })
                        }
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />

                    </div>
                  </div>

                  {/* Email */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Admin Email
                    </label>

                    <div className="relative">

                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            email: e.target.value,
                          })
                        }
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />

                    </div>
                  </div>

                  {/* Phone */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Phone Number
                    </label>

                    <div className="relative">

                      <Phone
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="tel"
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({
                            ...profile,
                            phone: e.target.value,
                          })
                        }
                        placeholder="Enter phone number"
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />

                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* ===============================================
                COMPANY
            =============================================== */}

            {activeSection === "company" && (
              <div className="p-5 sm:p-7">

                <div className="mb-6">

                  <h2 className="text-xl font-bold text-slate-950">
                    Company Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage your KVM Home Lift company details.
                  </p>

                </div>

                <div className="space-y-5">

                  {/* Company Name */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Company Name
                    </label>

                    <input
                      type="text"
                      value={company.name}
                      onChange={(e) =>
                        setCompany({
                          ...company,
                          name: e.target.value,
                        })
                      }
                      className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                    />

                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* Phone */}

                    <div>

                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Company Phone
                      </label>

                      <div className="relative">

                        <Phone
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          type="tel"
                          value={company.phone}
                          onChange={(e) =>
                            setCompany({
                              ...company,
                              phone: e.target.value,
                            })
                          }
                          placeholder="Company phone"
                          className="min-h-[48px] w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                        />

                      </div>

                    </div>

                    {/* Email */}

                    <div>

                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Company Email
                      </label>

                      <div className="relative">

                        <Mail
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                          type="email"
                          value={company.email}
                          onChange={(e) =>
                            setCompany({
                              ...company,
                              email: e.target.value,
                            })
                          }
                          placeholder="Company email"
                          className="min-h-[48px] w-full rounded-xl border border-slate-200 pl-11 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                        />

                      </div>

                    </div>

                  </div>

                  {/* Address */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Company Address
                    </label>

                    <div className="relative">

                      <MapPin
                        size={18}
                        className="absolute left-4 top-4 text-slate-400"
                      />

                      <textarea
                        value={company.address}
                        onChange={(e) =>
                          setCompany({
                            ...company,
                            address: e.target.value,
                          })
                        }
                        placeholder="Company address"
                        rows={4}
                        className="w-full resize-none rounded-xl border border-slate-200 px-11 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />

                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* ===============================================
                SECURITY
            =============================================== */}

            {activeSection === "security" && (
              <div className="p-5 sm:p-7">

                <div className="mb-6">

                  <h2 className="text-xl font-bold text-slate-950">
                    Security
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Change your admin password.
                  </p>

                </div>

                <div className="max-w-xl space-y-5">

                  {/* Current Password */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Current Password
                    </label>

                    <div className="relative">

                      <input
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        value={security.currentPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            currentPassword:
                              e.target.value,
                          })
                        }
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 pr-12 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(
                            !showPassword
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-slate-700"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>

                    </div>

                  </div>

                  {/* New Password */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      New Password
                    </label>

                    <input
                      type="password"
                      value={security.newPassword}
                      onChange={(e) =>
                        setSecurity({
                          ...security,
                          newPassword:
                            e.target.value,
                        })
                      }
                      className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                    />

                  </div>

                  {/* Confirm Password */}

                  <div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Confirm New Password
                    </label>

                    <input
                      type="password"
                      value={security.confirmPassword}
                      onChange={(e) =>
                        setSecurity({
                          ...security,
                          confirmPassword:
                            e.target.value,
                        })
                      }
                      className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                    />

                  </div>

                </div>

              </div>
            )}

            {/* ===============================================
                NOTIFICATIONS
            =============================================== */}

            {activeSection === "notifications" && (
              <div className="p-5 sm:p-7">

                <div className="mb-6">

                  <h2 className="text-xl font-bold text-slate-950">
                    Notifications
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Choose which notifications you want
                    to receive.
                  </p>

                </div>

                <div className="max-w-xl space-y-4">

                  {/* New Enquiry */}

                  <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">

                    <div>

                      <p className="text-sm font-bold text-slate-800">
                        New Enquiry
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Notify when a new customer submits
                        an enquiry.
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setNotifications({
                          ...notifications,
                          newEnquiry:
                            !notifications.newEnquiry,
                        })
                      }
                      className={`relative h-7 w-12 rounded-full transition ${
                        notifications.newEnquiry
                          ? "bg-amber-500"
                          : "bg-slate-300"
                      }`}
                    >

                      <span
                        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                          notifications.newEnquiry
                            ? "left-6"
                            : "left-1"
                        }`}
                      />

                    </button>

                  </div>

                  {/* Site Visit */}

                  <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">

                    <div>

                      <p className="text-sm font-bold text-slate-800">
                        Site Visit
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Notify when a site visit is
                        scheduled.
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setNotifications({
                          ...notifications,
                          siteVisit:
                            !notifications.siteVisit,
                        })
                      }
                      className={`relative h-7 w-12 rounded-full transition ${
                        notifications.siteVisit
                          ? "bg-amber-500"
                          : "bg-slate-300"
                      }`}
                    >

                      <span
                        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                          notifications.siteVisit
                            ? "left-6"
                            : "left-1"
                        }`}
                      />

                    </button>

                  </div>

                </div>

              </div>
            )}

            {/* =================================================
                SAVE BAR
            ================================================= */}

            <div className="flex flex-col gap-3 border-t border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

              {saved ? (
                <div className="flex items-center gap-2 text-sm font-semibold text-green-600">

                  <CheckCircle size={18} />

                  Settings saved successfully.

                </div>
              ) : (
                <p className="text-xs text-slate-400">
                  Changes are saved locally for now.
                </p>
              )}

              <button
                type="button"
                onClick={handleSave}
                className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 active:scale-95"
              >

                <Save size={18} />

                Save Changes

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}