"use client";

import { useEffect, useState } from "react";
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
  Loader2,
} from "lucide-react";

type Section =
  | "profile"
  | "company"
  | "security"
  | "notifications";

type Profile = {
  name: string;
  email: string;
  phone: string;
};

type Company = {
  name: string;
  phone: string;
  email: string;
  address: string;
  emailNewEnquiry: boolean;
  smsNewEnquiry: boolean;
  emailSiteVisit: boolean;
  smsSiteVisit: boolean;
};

type Security = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const emptyCompany: Company = {
  name: "KVM Home Lift",
  phone: "",
  email: "",
  address: "",
  emailNewEnquiry: true,
  smsNewEnquiry: false,
  emailSiteVisit: true,
  smsSiteVisit: false,
};

export default function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<Section>("profile");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [saved, setSaved] =
    useState(false);

  const [error, setError] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [profile, setProfile] =
    useState<Profile>({
      name: "",
      email: "",
      phone: "",
    });

  const [company, setCompany] =
    useState<Company>(emptyCompany);

  const [security, setSecurity] =
    useState<Security>({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  /* =========================================================
     LOAD SETTINGS
  ========================================================= */

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "/api/admin/settings",
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Failed to load settings."
          );
        }

        setProfile({
          name: data.profile?.name || "",
          email: data.profile?.email || "",
          phone: data.profile?.phone || "",
        });

        setCompany({
          name:
            data.company?.name ||
            "KVM Home Lift",

          phone:
            data.company?.phone || "",

          email:
            data.company?.email || "",

          address:
            data.company?.address || "",

          emailNewEnquiry:
            data.company?.emailNewEnquiry ??
            true,

          smsNewEnquiry:
            data.company?.smsNewEnquiry ??
            false,

          emailSiteVisit:
            data.company?.emailSiteVisit ??
            true,

          smsSiteVisit:
            data.company?.smsSiteVisit ??
            false,
        });
      } catch (err) {
        console.error(
          "Settings load error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load settings."
        );
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  /* =========================================================
     SAVE PROFILE / COMPANY / NOTIFICATIONS
  ========================================================= */

  const handleSave = async () => {
    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const response = await fetch(
        "/api/admin/settings",
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            profile,
            company,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to save settings."
        );
      }

      setProfile({
        name: data.profile.name,
        email: data.profile.email,
        phone: data.profile.phone || "",
      });

      setCompany({
        name: data.company.name,
        phone: data.company.phone || "",
        email: data.company.email || "",
        address:
          data.company.address || "",

        emailNewEnquiry:
          data.company.emailNewEnquiry,

        smsNewEnquiry:
          data.company.smsNewEnquiry,

        emailSiteVisit:
          data.company.emailSiteVisit,

        smsSiteVisit:
          data.company.smsSiteVisit,
      });

      setSaved(true);

      window.setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (err) {
      console.error(
        "Settings save error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to save settings."
      );
    } finally {
      setSaving(false);
    }
  };

  /* =========================================================
     CHANGE PASSWORD
  ========================================================= */

    const handlePasswordChange = async () => {
    try {
      setSaving(true);
      setSaved(false);
      setError("");

      // Validate fields
      if (!security.currentPassword) {
        setError("Please enter your current password.");
        return;
      }

      if (!security.newPassword) {
        setError("Please enter a new password.");
        return;
      }

      if (security.newPassword.length < 6) {
        setError(
          "New password must be at least 6 characters."
        );
        return;
      }

      if (!security.confirmPassword) {
        setError("Please confirm your new password.");
        return;
      }

      if (
        security.newPassword !==
        security.confirmPassword
      ) {
        setError("New passwords do not match.");
        return;
      }

      // IMPORTANT:
      // Password change uses /api/admin/change-password
      const response = await fetch(
        "/api/admin/change-password",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentPassword:
              security.currentPassword,

            newPassword:
              security.newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to change password."
        );
      }

      // Clear password fields
      setSecurity({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setSaved(true);

      window.setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (err) {
      console.error(
        "Password change error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to change password."
      );
    } finally {
      setSaving(false);
    }
  };
  
  /* =========================================================
     LOGOUT
  ========================================================= */

  const handleLogout = async () => {
    try {
      await fetch(
        "/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );
    } finally {
      window.location.href =
        "/admin/login";
    }
  };

  const sections = [
    {
      id: "profile" as const,
      title: "Admin Profile",
      description:
        "Manage your admin account",
      icon: User,
    },
    {
      id: "company" as const,
      title: "Company",
      description:
        "Manage company information",
      icon: Building2,
    },
    {
      id: "security" as const,
      title: "Security",
      description:
        "Manage password and security",
      icon: Shield,
    },
    {
      id: "notifications" as const,
      title: "Notifications",
      description:
        "Manage notification preferences",
      icon: Bell,
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-slate-100">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-600">
          <Loader2
            size={20}
            className="animate-spin"
          />
          Loading settings...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-950 sm:text-3xl">
            Settings
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your KVM Home Lift admin settings.
          </p>
        </div>

        {/* ERROR */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">

          {/* SIDEBAR */}

          <aside className="h-fit rounded-2xl bg-white p-3 shadow-sm">
            <div className="space-y-1">

              {sections.map(
                (section) => {
                  const Icon =
                    section.icon;

                  const active =
                    activeSection ===
                    section.id;

                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() =>
                        setActiveSection(
                          section.id
                        )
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
                }
              )}

            </div>

            <div className="mt-3 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </aside>

          {/* CONTENT */}

          <main className="rounded-2xl bg-white shadow-sm">

            {/* PROFILE */}

            {activeSection ===
              "profile" && (
              <section className="p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Admin Profile
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Update your administrator account details.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  <Field
                    label="Admin Name"
                    icon={
                      <User size={18} />
                    }
                    value={profile.name}
                    onChange={(value) =>
                      setProfile({
                        ...profile,
                        name: value,
                      })
                    }
                  />

                  <Field
                    label="Admin Email"
                    icon={
                      <Mail size={18} />
                    }
                    type="email"
                    value={profile.email}
                    onChange={(value) =>
                      setProfile({
                        ...profile,
                        email: value,
                      })
                    }
                  />

                  <Field
                    label="Phone Number"
                    icon={
                      <Phone size={18} />
                    }
                    type="tel"
                    value={profile.phone}
                    placeholder="Enter phone number"
                    onChange={(value) =>
                      setProfile({
                        ...profile,
                        phone: value,
                      })
                    }
                  />

                </div>
              </section>
            )}

            {/* COMPANY */}

            {activeSection ===
              "company" && (
              <section className="p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Company Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage your KVM Home Lift company details.
                  </p>
                </div>

                <div className="space-y-5">

                  <Field
                    label="Company Name"
                    value={company.name}
                    onChange={(value) =>
                      setCompany({
                        ...company,
                        name: value,
                      })
                    }
                  />

                  <div className="grid gap-5 sm:grid-cols-2">

                    <Field
                      label="Company Phone"
                      icon={
                        <Phone size={18} />
                      }
                      type="tel"
                      value={company.phone}
                      placeholder="Company phone"
                      onChange={(value) =>
                        setCompany({
                          ...company,
                          phone: value,
                        })
                      }
                    />

                    <Field
                      label="Company Email"
                      icon={
                        <Mail size={18} />
                      }
                      type="email"
                      value={company.email}
                      placeholder="Company email"
                      onChange={(value) =>
                        setCompany({
                          ...company,
                          email: value,
                        })
                      }
                    />

                  </div>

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
                        rows={4}
                        value={
                          company.address
                        }
                        onChange={(e) =>
                          setCompany({
                            ...company,
                            address:
                              e.target.value,
                          })
                        }
                        placeholder="Company address"
                        className="w-full resize-none rounded-xl border border-slate-200 px-11 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                </div>
              </section>
            )}

            {/* SECURITY */}

            {activeSection ===
              "security" && (
              <section className="p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Security
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Change your admin password.
                  </p>
                </div>

                <div className="max-w-xl space-y-5">

                  <PasswordField
                    label="Current Password"
                    value={
                      security.currentPassword
                    }
                    show={
                      showPassword
                    }
                    onToggle={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    onChange={(value) =>
                      setSecurity({
                        ...security,
                        currentPassword:
                          value,
                      })
                    }
                  />

                  <PasswordField
                    label="New Password"
                    value={
                      security.newPassword
                    }
                    show={
                      showPassword
                    }
                    onToggle={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    onChange={(value) =>
                      setSecurity({
                        ...security,
                        newPassword:
                          value,
                      })
                    }
                  />

                  <PasswordField
                    label="Confirm New Password"
                    value={
                      security.confirmPassword
                    }
                    show={
                      showPassword
                    }
                    onToggle={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    onChange={(value) =>
                      setSecurity({
                        ...security,
                        confirmPassword:
                          value,
                      })
                    }
                  />

                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={
                      handlePasswordChange
                    }
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving && (
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                    )}

                    Change Password
                  </button>
                </div>
              </section>
            )}

            {/* NOTIFICATIONS */}

            {activeSection ===
              "notifications" && (
              <section className="p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Notifications
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Choose how you want to receive admin notifications.
                  </p>
                </div>

                <div className="max-w-2xl space-y-4">

                  <NotificationCard
                    title="New Enquiry"
                    description="Send an email when a new customer submits an enquiry."
                    enabled={
                      company.emailNewEnquiry
                    }
                    onChange={(value) =>
                      setCompany({
                        ...company,
                        emailNewEnquiry:
                          value,
                      })
                    }
                    label="Email"
                  />

                  <NotificationCard
                    title="New Enquiry SMS"
                    description="Send an SMS when a new customer submits an enquiry."
                    enabled={
                      company.smsNewEnquiry
                    }
                    onChange={(value) =>
                      setCompany({
                        ...company,
                        smsNewEnquiry:
                          value,
                      })
                    }
                    label="SMS"
                  />

                  <NotificationCard
                    title="Site Visit Email"
                    description="Send an email when a site visit is scheduled."
                    enabled={
                      company.emailSiteVisit
                    }
                    onChange={(value) =>
                      setCompany({
                        ...company,
                        emailSiteVisit:
                          value,
                      })
                    }
                    label="Email"
                  />

                  <NotificationCard
                    title="Site Visit SMS"
                    description="Send an SMS when a site visit is scheduled."
                    enabled={
                      company.smsSiteVisit
                    }
                    onChange={(value) =>
                      setCompany({
                        ...company,
                        smsSiteVisit:
                          value,
                      })
                    }
                    label="SMS"
                  />

                </div>
              </section>
            )}

            {/* SAVE BAR */}

            {activeSection !==
              "security" && (
              <div className="flex flex-col gap-3 border-t border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

                {saved ? (
                  <div className="flex items-center gap-2 text-sm font-semibold text-green-600">
                    <CheckCircle
                      size={18}
                    />
                    Settings saved successfully.
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">
                    Changes are saved to the database.
                  </p>
                )}

                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSave}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                  ) : (
                    <Save size={18} />
                  )}

                  Save Changes
                </button>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   FIELD
========================================================= */

function Field({
  label,
  value,
  onChange,
  icon,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}

        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className={`min-h-[48px] w-full rounded-xl border border-slate-200 pr-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 ${
            icon ? "pl-11" : "px-4"
          }`}
        />
      </div>
    </div>
  );
}

/* =========================================================
   PASSWORD FIELD
========================================================= */

function PasswordField({
  label,
  value,
  show,
  onToggle,
  onChange,
}: {
  label: string;
  value: string;
  show: boolean;
  onToggle: () => void;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        <input
          type={
            show
              ? "text"
              : "password"
          }
          value={value}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 pr-12 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:text-slate-700"
        >
          {show ? (
            <EyeOff size={18} />
          ) : (
            <Eye size={18} />
          )}
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   NOTIFICATION CARD
========================================================= */

function NotificationCard({
  title,
  description,
  enabled,
  onChange,
  label,
}: {
  title: string;
  description: string;
  enabled: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4">
      <div className="min-w-0">
        <p className="text-sm font-bold text-slate-800">
          {title}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        aria-label={`${label} ${title}`}
        onClick={() =>
          onChange(!enabled)
        }
        className={`relative h-7 w-12 shrink-0 rounded-full transition ${
          enabled
            ? "bg-amber-500"
            : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
            enabled
              ? "left-6"
              : "left-1"
          }`}
        />
      </button>
    </div>
  );
}