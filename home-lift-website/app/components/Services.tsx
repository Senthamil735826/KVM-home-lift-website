import {
  MapPin,
  Ruler,
  PencilRuler,
  Factory,
  Wrench,
  ClipboardCheck,
  Handshake,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MapPin,
    title: "Site Visit & Home Assessment",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Measurement & Lift Planning",
  },
  {
    number: "03",
    icon: PencilRuler,
    title: "Lift Design & Proposal",
  },
  {
    number: "04",
    icon: Factory,
    title: "Home Lift Manufacturing",
  },
  {
    number: "05",
    icon: Wrench,
    title: "Professional Installation",
  },
  {
    number: "06",
    icon: ClipboardCheck,
    title: "Testing & Safety Inspection",
  },
  {
    number: "07",
    icon: Handshake,
    title: "Handover & After-Sales Support",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Home Lift Installation & Services
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            From site assessment to professional handover.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            KVM Home Lift follows a structured process for planning,
            manufacturing and installing residential lifts. We assess your
            home, understand your requirements and complete the installation
            with proper testing and after-sales support in Chennai.
          </p>
        </div>

        {/* Process Steps */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-amber-600">
                    {step.number}
                  </span>

                  <Icon size={26} className="text-slate-950" />
                </div>

                <h3 className="mt-7 font-bold">{step.title}</h3>
              </div>
            );
          })}
        </div>

        {/* After-Sales Support */}
        <div className="mt-16 rounded-3xl bg-amber-500 p-8 md:p-12">
          <h3 className="text-3xl font-bold text-slate-950">
            Professional support beyond installation.
          </h3>

          <p className="mt-4 max-w-2xl leading-7 text-slate-800">
            Our support continues after installation with service,
            maintenance and assistance for your residential lift, helping
            homeowners enjoy reliable day-to-day operation.
          </p>
        </div>
      </div>
    </section>
  );
}