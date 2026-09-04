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
    title: "Site Visit & Assessment",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Measurement & Planning",
  },
  {
    number: "03",
    icon: PencilRuler,
    title: "Design & Proposal",
  },
  {
    number: "04",
    icon: Factory,
    title: "Manufacturing",
  },
  {
    number: "05",
    icon: Wrench,
    title: "Installation",
  },
  {
    number: "06",
    icon: ClipboardCheck,
    title: "Testing & Safety Check",
  },
  {
    number: "07",
    icon: Handshake,
    title: "Handover & Support",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            Our Process
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            From site visit to handover.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            A structured process helps us understand your home, plan the
            installation and deliver the lift with proper testing and support.
          </p>
        </div>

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

        <div className="mt-16 rounded-3xl bg-amber-500 p-8 md:p-12">
          <h3 className="text-3xl font-bold text-slate-950">
            Professional service beyond installation.
          </h3>

          <p className="mt-4 max-w-2xl leading-7 text-slate-800">
            Our support continues after installation with service and
            maintenance assistance for your residential lift.
          </p>
        </div>
      </div>
    </section>
  );
}