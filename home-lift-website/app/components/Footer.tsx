import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div className="lg:col-span-2">
            <img
              src="/images/icon-removebg-preview.png"
              alt="KVM Home Lift"
              className="h-14 w-auto object-contain"
            />

            <p className="mt-6 max-w-md leading-7 text-white/60">
              KVM Home Lift provides residential home lift solutions in
              Chennai, with a focus on safe design, professional
              installation, reliable service and after-sales support.
            </p>

            {/* Phone Button */}
            <a
              href="tel:+919344514978"
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-amber-500 px-6 py-3 font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <Phone size={18} />
              93445 14978
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <a
                href="#home"
                className="transition hover:text-amber-500"
              >
                Home
              </a>

              <a
                href="#products"
                className="transition hover:text-amber-500"
              >
                Home Lift Solutions
              </a>

              <a
                href="#about"
                className="transition hover:text-amber-500"
              >
                About KVM Home Lift
              </a>

              <a
                href="#safety"
                className="transition hover:text-amber-500"
              >
                Safety
              </a>

              <a
                href="#services"
                className="transition hover:text-amber-500"
              >
                Home Lift Services
              </a>

              <a
                href="#projects"
                className="transition hover:text-amber-500"
              >
                Residential Lift Projects
              </a>

              <a
                href="#faq"
                className="transition hover:text-amber-500"
              >
                Home Lift FAQ
              </a>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-bold text-white">
              Contact KVM Home Lift
            </h3>

            <div className="mt-5 space-y-5 text-sm text-white/60">

              {/* Phone */}
              <a
                href="tel:+919344514978"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone
                  size={18}
                  className="shrink-0 text-amber-500"
                />
                <span>93445 14978</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919344514978"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MessageCircle
                  size={18}
                  className="shrink-0 text-amber-500"
                />
                <span>WhatsApp Consultation</span>
              </a>

              {/* Email */}
              <a
                href="mailto:kvmhomelift@gmail.com"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail
                  size={18}
                  className="shrink-0 text-amber-500"
                />
                <span>kvmhomelift@gmail.com</span>
              </a>

              {/* Location */}
              <a
                href="https://maps.app.goo.gl/GsJrdTywGhAUstF98?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MapPin
                  size={18}
                  className="shrink-0 text-amber-500"
                />
                <span>Visit Our Location</span>
              </a>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-16 border-t border-white/10 pt-7 text-center text-sm text-white/40">
          © {new Date().getFullYear()} KVM Home Lift. All rights reserved.
        </div>

      </div>
    </footer>
  );
}