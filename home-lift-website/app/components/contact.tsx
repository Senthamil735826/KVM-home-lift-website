"use client";

import { FormEvent, useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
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

const initialForm = {
  name: "",
  phone: "",
  email: "",
  address: "",
  requirement: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      const savedEnquiries = localStorage.getItem("kvm-enquiries");

      let enquiries: Enquiry[] = [];

      if (savedEnquiries) {
        try {
          enquiries = JSON.parse(savedEnquiries);
        } catch {
          enquiries = [];
        }
      }

      const newEnquiry: Enquiry = {
        id: Date.now(),

        name: form.name.trim(),

        phone: form.phone.trim(),

        email: form.email.trim(),

        address: form.address.trim(),

        requirement: form.requirement,

        message: form.message.trim(),

        date: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }),

        status: "New",
      };

      const updatedEnquiries = [
        newEnquiry,
        ...enquiries,
      ];

      localStorage.setItem(
        "kvm-enquiries",
        JSON.stringify(updatedEnquiries)
      );

      setForm(initialForm);

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error("Failed to save enquiry:", error);

      alert(
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-slate-950 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
            Contact Us
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Let's plan your lift.
          </h2>

          <p className="mt-5 leading-7 text-white/60">
            Tell us about your requirements and our
            team will get in touch with you.
          </p>

        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">

          {/* Contact Information */}
          <div className="space-y-5 lg:col-span-2">

            {/* Phone */}
            <a
              href="tel:+919344514978"
              className="block rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/10"
            >
              <Phone
                className="text-amber-500"
                size={22}
              />

              <h3 className="mt-4 font-bold">
                Call Us
              </h3>

              <p className="mt-2 text-white/60">
                93445 14978
              </p>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919344514978"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/10"
            >
              <MessageCircle
                className="text-amber-500"
                size={22}
              />

              <h3 className="mt-4 font-bold">
                WhatsApp
              </h3>

              <p className="mt-2 text-white/60">
                WhatsApp Consultation
              </p>
            </a>

            {/* Email */}
            <a
              href="mailto:senthamil735826@gmail.com"
              className="block rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/10"
            >
              <Mail
                className="text-amber-500"
                size={22}
              />

              <h3 className="mt-4 font-bold">
                Email Us
              </h3>

              <p className="mt-2 break-all text-white/60">
                senthamil735826@gmail.com
              </p>
            </a>

            {/* Site Visit */}
            <a
              href="https://maps.app.goo.gl/GsJrdTywGhAUstF98?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/10"
            >
              <MapPin
                className="text-amber-500"
                size={22}
              />

              <h3 className="mt-4 font-bold">
                Site Visit
              </h3>

              <p className="mt-2 text-white/60">
                Site visit available for lift planning
                and consultation.
              </p>
            </a>

          </div>

          {/* Form */}
          <div className="rounded-3xl border border-white/10 bg-white p-7 text-slate-950 shadow-xl md:p-9 lg:col-span-3">

            <h3 className="text-2xl font-bold">
              Send us your requirement
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Fill in your details and our team will
              contact you shortly.
            </p>

            {submitted && (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                Thank you! Your enquiry has been
                submitted successfully.
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-5"
            >

              {/* Name + Phone */}
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Name *
                  </label>

                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Phone *
                  </label>

                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        phone: e.target.value,
                      })
                    }
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                  />
                </div>

              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Email *
                </label>

                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                />
              </div>

              {/* Address */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Address *
                </label>

                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      address: e.target.value,
                    })
                  }
                  placeholder="Enter your address"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                />
              </div>

              {/* Requirement */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Lift Requirement *
                </label>

                <select
                  required
                  value={form.requirement}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      requirement: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                >
                  <option value="">
                    Select a requirement
                  </option>

                  <option value="Home Lift">
                    Home Lift
                  </option>

                  <option value="Villa Lift">
                    Villa Lift
                  </option>

                  <option value="Residential Lift">
                    Residential Lift
                  </option>

                  <option value="Site Visit">
                    Site Visit
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Message
                </label>

                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  placeholder="Tell us about your lift requirements..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-semibold text-white transition duration-300 hover:bg-amber-500 hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={18} />

                {loading
                  ? "Submitting..."
                  : "Submit Enquiry"}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}