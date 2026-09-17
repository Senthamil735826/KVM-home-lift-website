"use client";

import { FormEvent, useState } from "react";
import {
  Send,
  CheckCircle,
  Loader2,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    requirement: "",
    address: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to submit enquiry."
        );
      }

      setSuccess(
        "Thank you! Your enquiry has been submitted successfully."
      );

      setTimeout(() => {
        setSuccess("");
      }, 5000);

      setForm({
        name: "",
        phone: "",
        email: "",
        requirement: "",
        address: "",
        message: "",
      });
    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-100 px-5 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">

        {/* Heading */}

        <div className="mb-10 text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
            Contact KVM Home Lift
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
            Request a Free Home Lift Consultation
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Looking for a reliable home lift solution? Tell us about your
            residential lift requirements, and the KVM Home Lift team will
            contact you shortly.
          </p>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-6 shadow-xl sm:p-8"
        >

          <div className="grid gap-5 sm:grid-cols-2">

            {/* Name */}

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Full Name *
              </label>

              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {/* Phone */}

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Phone Number *
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                required
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {/* Email */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="min-h-[48px] w-full rounded-xl border border-slate-200 px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {/* Requirement */}

            <div>
              <label
                htmlFor="requirement"
                className="mb-2 block text-sm font-semibold text-slate-800"
              >
                Requirement *
              </label>

              <select
                id="requirement"
                name="requirement"
                value={form.requirement}
                onChange={handleChange}
                required
                className="min-h-[48px] w-full rounded-xl border border-slate-200 bg-white px-4 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="">
                  Select requirement
                </option>

                <option value="Home Lift">
                  Home Lift
                </option>

                <option value="Villa Lift">
                  Villa Lift
                </option>

                <option value="Duplex Lift">
                  Duplex Lift
                </option>

                <option value="Existing Building">
                  Existing Building
                </option>

                <option value="Modernization">
                  Modernization
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

          </div>

          {/* Address */}

          <div className="mt-5">

            <label
              htmlFor="address"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Address
            </label>

            <textarea
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter your address"
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
            />

          </div>

          {/* Message */}

          <div className="mt-5">

            <label
              htmlFor="message"
              className="mb-2 block text-sm font-semibold text-slate-800"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us more about your home lift requirement..."
              rows={4}
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"
            />

          </div>

          {/* Success */}

          {success && (
            <div className="mt-5 flex items-start gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">

              <CheckCircle
                size={20}
                className="mt-0.5 shrink-0"
              />

              <span>{success}</span>

            </div>
          )}

          {/* Error */}

          {error && (
            <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Submit */}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-4 font-semibold text-white transition hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
          >

            {loading ? (
              <>
                <Loader2
                  size={19}
                  className="animate-spin"
                />
                Submitting...
              </>
            ) : (
              <>
                Submit Enquiry
                <Send size={18} />
              </>
            )}

          </button>

        </form>

      </div>
    </section>
  );
}