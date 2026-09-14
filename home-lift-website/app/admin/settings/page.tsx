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

type ApiResponse = {
  success?: boolean;
  message?: string;
};

/* ============================================================
   SETTINGS SECTIONS
============================================================ */

const sections = [
  {
    id: "profile" as Section,
    name: "Profile",
    description: "Manage your admin profile",
    icon: User,
  },
  {
    id: "company" as Section,
    name: "Company",
    description: "Manage company information",
    icon: Building2,
  },
  {
    id: "security" as Section,
    name: "Security",
    description: "Change your password",
    icon: Shield,
  },
  {
    id: "notifications" as Section,
    name: "Notifications",
    description: "Manage notification preferences",
    icon: Bell,
  },
];

/* ============================================================
   PASSWORD FIELD
   IMPORTANT:
   Keep this OUTSIDE AdminSettingsPage.
   This prevents the input from losing focus while typing.
============================================================ */

function PasswordField({
  label,
  value,
  show,
  onToggle,
  onChange,
  autoComplete,
  placeholder,
}: {
  label: string;
  value: string;
  show: boolean;
  onToggle: () => void;
  onChange: (value: string) => void;
  autoComplete: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        {/* Lock Icon */}
        <Shield
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        {/* Password Input */}
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-11 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
        />

        {/* Show / Hide Password */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN SETTINGS PAGE
============================================================ */

export default function AdminSettingsPage() {
  const [activeSection, setActiveSection] =
    useState<Section>("profile");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  /* ==========================================================
     PASSWORD VISIBILITY
  ========================================================== */

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  /* ==========================================================
     PROFILE
  ========================================================== */

  const [profile, setProfile] = useState<Profile>({
    name: "",
    email: "",
    phone: "",
  });

  /* ==========================================================
     COMPANY
  ========================================================== */

  const [company, setCompany] = useState<Company>({
    name: "",
    phone: "",
    email: "",
    address: "",
    emailNewEnquiry: true,
    smsNewEnquiry: true,
    emailSiteVisit: true,
    smsSiteVisit: true,
  });

  /* ==========================================================
     SECURITY
  ========================================================== */

  const [security, setSecurity] = useState<Security>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  /* ============================================================
     LOAD SETTINGS
  ============================================================ */

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/admin/settings", {
          method: "GET",
          credentials: "include",
        });

        const contentType =
          response.headers.get("content-type") || "";

        let data: ApiResponse & {
          profile?: Profile;
          company?: Company;
        } = {};

        if (contentType.includes("application/json")) {
          data = await response.json();
        } else {
          const text = await response.text();

          console.error(
            "Non-JSON settings response:",
            text
          );

          throw new Error(
            `Server returned ${response.status}. Please check the settings API route.`
          );
        }

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load settings."
          );
        }

        /* Profile */

        if (data.profile) {
          setProfile({
            name: data.profile.name || "",
            email: data.profile.email || "",
            phone: data.profile.phone || "",
          });
        }

        /* Company */

        if (data.company) {
          setCompany({
            name: data.company.name || "",
            phone: data.company.phone || "",
            email: data.company.email || "",
            address: data.company.address || "",

            emailNewEnquiry:
              data.company.emailNewEnquiry ?? true,

            smsNewEnquiry:
              data.company.smsNewEnquiry ?? true,

            emailSiteVisit:
              data.company.emailSiteVisit ?? true,

            smsSiteVisit:
              data.company.smsSiteVisit ?? true,
          });
        }
      } catch (err) {
        console.error(
          "Settings loading error:",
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

  /* ============================================================
     SAVE PROFILE / COMPANY / NOTIFICATIONS
  ============================================================ */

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
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            profile,
            company,
          }),
        }
      );

      const contentType =
        response.headers.get("content-type") || "";

      let data: ApiResponse = {};

      if (contentType.includes("application/json")) {
        data = await response.json();
      } else {
        const text = await response.text();

        console.error(
          "Non-JSON save response:",
          text
        );

        throw new Error(
          `Server returned ${response.status}. Please check the settings API route.`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save settings."
        );
      }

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

  /* ============================================================
     CHANGE PASSWORD
  ============================================================ */

  const handlePasswordChange = async () => {
    setError("");
    setSaved(false);

    /* Validation */

    if (!security.currentPassword) {
      setError(
        "Please enter your current password."
      );
      return;
    }

    if (!security.newPassword) {
      setError(
        "Please enter a new password."
      );
      return;
    }

    if (security.newPassword.length < 6) {
      setError(
        "New password must be at least 6 characters."
      );
      return;
    }

    if (!security.confirmPassword) {
      setError(
        "Please confirm your new password."
      );
      return;
    }

    if (
      security.newPassword !==
      security.confirmPassword
    ) {
      setError(
        "New passwords do not match."
      );
      return;
    }

    if (
      security.currentPassword ===
      security.newPassword
    ) {
      setError(
        "New password must be different from the current password."
      );
      return;
    }

    try {
      setSaving(true);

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

      const contentType =
        response.headers.get("content-type") || "";

      let data: ApiResponse = {};

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        data = await response.json();
      } else {
        const text = await response.text();

        console.error(
          "Non-JSON password response:",
          text
        );

        throw new Error(
          `API returned ${response.status} instead of JSON.`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to change password."
        );
      }

      /* Clear password fields */

      setSecurity({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      /* Reset eye buttons */

      setShowPassword({
        current: false,
        new: false,
        confirm: false,
      });

      /* Success */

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

  /* ============================================================
     LOGOUT
  ============================================================ */

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error(
        "Logout error:",
        error
      );
    } finally {
      window.location.href =
        "/admin/login";
    }
  };

  /* ============================================================
     LOADING
  ============================================================ */

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#eef3f9]">
        <div className="flex items-center gap-3 text-slate-600">
          <Loader2
            size={22}
            className="animate-spin"
          />

          <span>
            Loading settings...
          </span>
        </div>
      </div>
    );
  }

  /* ============================================================
     UI
  ============================================================ */

  return (
    <div className="min-h-screen bg-[#eef3f9] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="mb-8">
          <p className="mb-1 text-sm font-medium text-slate-500">
            Website Management
          </p>

          <h1 className="text-3xl font-bold text-slate-950">
            Admin Settings
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your profile, company information,
            security and notifications.
          </p>
        </div>

        {/* ======================================================
            SUCCESS
        ====================================================== */}

        {saved && (
          <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
            <CheckCircle size={19} />

            <span>
              Changes saved successfully.
            </span>
          </div>
        )}

        {/* ======================================================
            ERROR
        ====================================================== */}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* ======================================================
            LAYOUT
        ====================================================== */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[292px_1fr]">

          {/* ====================================================
              SETTINGS SIDEBAR
          ==================================================== */}

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">

            {/* SECTIONS */}

            <div className="space-y-1">

              {sections.map((section) => {
                const Icon = section.icon;

                const active =
                  activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(
                        section.id
                      );

                      setError("");
                      setSaved(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                      active
                        ? "bg-slate-50 text-slate-950 ring-1 ring-slate-200"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`}
                  >
                    <Icon
                      size={19}
                      className={
                        active
                          ? "text-slate-950"
                          : "text-slate-400"
                      }
                    />

                    <div className="min-w-0">
                      <p className="text-sm font-semibold">
                        {section.name}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-400">
                        {section.description}
                      </p>
                    </div>
                  </button>
                );
              })}

            </div>

            {/* LOGOUT */}

            <div className="mt-4 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
              >
                <LogOut size={19} />

                Logout
              </button>
            </div>

          </aside>

          {/* ====================================================
              MAIN CONTENT
          ==================================================== */}

          <main className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* ==================================================
                PROFILE
            ================================================== */}

            {activeSection === "profile" && (
              <section>

                {/* HEADER */}

                <div className="border-b border-slate-200 p-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Profile
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Update your administrator profile
                    information.
                  </p>
                </div>

                {/* FORM */}

                <div className="space-y-6 p-6">

                  {/* NAME */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Full Name
                    </label>

                    <div className="relative">
                      <User
                        size={19}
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
                        placeholder="Enter your name"
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={19}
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
                        placeholder="Enter your email"
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  {/* PHONE */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={19}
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
                        placeholder="Enter your phone number"
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                </div>

                {/* SAVE */}

                <div className="flex justify-end border-t border-slate-200 p-6">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2
                          size={18}
                          className="animate-spin"
                        />

                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={18} />

                        Save Changes
                      </>
                    )}
                  </button>
                </div>

              </section>
            )}

            {/* ==================================================
                COMPANY
            ================================================== */}

            {activeSection === "company" && (
              <section>

                {/* HEADER */}

                <div className="border-b border-slate-200 p-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Company
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage your company information.
                  </p>
                </div>

                {/* FORM */}

                <div className="space-y-6 p-6">

                  {/* COMPANY NAME */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Company Name
                    </label>

                    <div className="relative">
                      <Building2
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="text"
                        value={company.name}
                        onChange={(e) =>
                          setCompany({
                            ...company,
                            name: e.target.value,
                          })
                        }
                        placeholder="Company name"
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  {/* PHONE */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Company Phone
                    </label>

                    <div className="relative">
                      <Phone
                        size={19}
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
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Company Email
                    </label>

                    <div className="relative">
                      <Mail
                        size={19}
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
                        className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  {/* ADDRESS */}

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Address
                    </label>

                    <div className="relative">
                      <MapPin
                        size={19}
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
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                </div>

                {/* SAVE */}

                <div className="flex justify-end border-t border-slate-200 p-6">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2
                          size={18}
                          className="animate-spin"
                        />

                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={18} />

                        Save Changes
                      </>
                    )}
                  </button>
                </div>

              </section>
            )}

            {/* ==================================================
                SECURITY
            ================================================== */}

            {activeSection === "security" && (
              <section>

                {/* HEADER */}

                <div className="border-b border-slate-200 p-6">
                  <div className="flex items-start gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50">
                      <Shield
                        size={22}
                        className="text-amber-600"
                      />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-slate-950">
                        Security
                      </h2>

                      <p className="mt-1 text-sm text-slate-500">
                        Manage your account password
                        and security.
                      </p>
                    </div>

                  </div>
                </div>

                {/* CHANGE PASSWORD */}

                <div className="p-6">
                  <div className="max-w-2xl">

                    {/* TITLE */}

                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-slate-950">
                        Change Password
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Update your admin login password.
                      </p>
                    </div>

                    {/* PASSWORD FIELDS */}

                    <div className="space-y-5">

                      {/* CURRENT PASSWORD */}

                      <PasswordField
                        label="Current Password"
                        value={security.currentPassword}
                        show={showPassword.current}
                        onToggle={() =>
                          setShowPassword((prev) => ({
                            ...prev,
                            current:
                              !prev.current,
                          }))
                        }
                        onChange={(value) =>
                          setSecurity((prev) => ({
                            ...prev,
                            currentPassword:
                              value,
                          }))
                        }
                        autoComplete="current-password"
                        placeholder="Enter current password"
                      />

                      {/* NEW PASSWORD */}

                      <PasswordField
                        label="New Password"
                        value={security.newPassword}
                        show={showPassword.new}
                        onToggle={() =>
                          setShowPassword((prev) => ({
                            ...prev,
                            new: !prev.new,
                          }))
                        }
                        onChange={(value) =>
                          setSecurity((prev) => ({
                            ...prev,
                            newPassword: value,
                          }))
                        }
                        autoComplete="new-password"
                        placeholder="Enter new password"
                      />

                      {/* CONFIRM PASSWORD */}

                      <PasswordField
                        label="Confirm New Password"
                        value={security.confirmPassword}
                        show={showPassword.confirm}
                        onToggle={() =>
                          setShowPassword((prev) => ({
                            ...prev,
                            confirm:
                              !prev.confirm,
                          }))
                        }
                        onChange={(value) =>
                          setSecurity((prev) => ({
                            ...prev,
                            confirmPassword:
                              value,
                          }))
                        }
                        autoComplete="new-password"
                        placeholder="Confirm new password"
                      />

                    </div>

                    {/* REQUIREMENTS */}

                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-700">
                        Password requirements
                      </p>

                      <ul className="mt-2 space-y-1 text-xs text-slate-500">
                        <li>
                          • Minimum 6 characters
                        </li>

                        <li>
                          • New password and confirmation
                          must match
                        </li>

                        <li>
                          • New password must be different
                          from the current password
                        </li>
                      </ul>
                    </div>

                    {/* CHANGE PASSWORD BUTTON */}

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handlePasswordChange}
                        disabled={saving}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {saving ? (
                          <>
                            <Loader2
                              size={18}
                              className="animate-spin"
                            />

                            Changing Password...
                          </>
                        ) : (
                          <>
                            <Shield size={18} />

                            Change Password
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>

              </section>
            )}

            {/* ==================================================
                NOTIFICATIONS
            ================================================== */}

            {activeSection === "notifications" && (
              <section>

                {/* HEADER */}

                <div className="border-b border-slate-200 p-6">
                  <h2 className="text-xl font-bold text-slate-950">
                    Notifications
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage how you receive notifications.
                  </p>
                </div>

                <div className="p-6">
                  <div className="space-y-6">

                    {/* ==================================================
                        NEW ENQUIRY
                    ================================================== */}

                    <div>
                      <h3 className="text-base font-bold text-slate-950">
                        New Enquiry
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Get notified when a new enquiry
                        is submitted.
                      </p>

                      <div className="mt-4 space-y-3">

                        {/* EMAIL */}

                        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:bg-slate-50">
                          <div className="flex items-center gap-3">
                            <Mail
                              size={19}
                              className="text-slate-500"
                            />

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                Email Notification
                              </p>

                              <p className="text-xs text-slate-500">
                                Receive new enquiry
                                alerts by email.
                              </p>
                            </div>
                          </div>

                          <input
                            type="checkbox"
                            checked={
                              company.emailNewEnquiry
                            }
                            onChange={(e) =>
                              setCompany((prev) => ({
                                ...prev,
                                emailNewEnquiry:
                                  e.target.checked,
                              }))
                            }
                            className="h-5 w-5 rounded accent-amber-500"
                          />
                        </label>

                        {/* SMS */}

                        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:bg-slate-50">
                          <div className="flex items-center gap-3">
                            <Phone
                              size={19}
                              className="text-slate-500"
                            />

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                SMS Notification
                              </p>

                              <p className="text-xs text-slate-500">
                                Receive new enquiry
                                alerts by SMS.
                              </p>
                            </div>
                          </div>

                          <input
                            type="checkbox"
                            checked={
                              company.smsNewEnquiry
                            }
                            onChange={(e) =>
                              setCompany((prev) => ({
                                ...prev,
                                smsNewEnquiry:
                                  e.target.checked,
                              }))
                            }
                            className="h-5 w-5 rounded accent-amber-500"
                          />
                        </label>

                      </div>
                    </div>

                    {/* ==================================================
                        SITE VISIT
                    ================================================== */}

                    <div className="border-t border-slate-200 pt-6">
                      <h3 className="text-base font-bold text-slate-950">
                        Site Visit
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Get notified about site visit
                        related updates.
                      </p>

                      <div className="mt-4 space-y-3">

                        {/* EMAIL */}

                        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:bg-slate-50">
                          <div className="flex items-center gap-3">
                            <Mail
                              size={19}
                              className="text-slate-500"
                            />

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                Email Notification
                              </p>

                              <p className="text-xs text-slate-500">
                                Receive site visit
                                updates by email.
                              </p>
                            </div>
                          </div>

                          <input
                            type="checkbox"
                            checked={
                              company.emailSiteVisit
                            }
                            onChange={(e) =>
                              setCompany((prev) => ({
                                ...prev,
                                emailSiteVisit:
                                  e.target.checked,
                              }))
                            }
                            className="h-5 w-5 rounded accent-amber-500"
                          />
                        </label>

                        {/* SMS */}

                        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:bg-slate-50">
                          <div className="flex items-center gap-3">
                            <Phone
                              size={19}
                              className="text-slate-500"
                            />

                            <div>
                              <p className="text-sm font-semibold text-slate-800">
                                SMS Notification
                              </p>

                              <p className="text-xs text-slate-500">
                                Receive site visit
                                updates by SMS.
                              </p>
                            </div>
                          </div>

                          <input
                            type="checkbox"
                            checked={
                              company.smsSiteVisit
                            }
                            onChange={(e) =>
                              setCompany((prev) => ({
                                ...prev,
                                smsSiteVisit:
                                  e.target.checked,
                              }))
                            }
                            className="h-5 w-5 rounded accent-amber-500"
                          />
                        </label>

                      </div>
                    </div>

                  </div>
                </div>

                {/* SAVE */}

                <div className="flex justify-end border-t border-slate-200 p-6">
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving ? (
                      <>
                        <Loader2
                          size={18}
                          className="animate-spin"
                        />

                        Saving...
                      </>
                    ) : (
                      <>
                        <Save size={18} />

                        Save Changes
                      </>
                    )}
                  </button>
                </div>

              </section>
            )}

          </main>

        </div>
      </div>
    </div>
  );
}