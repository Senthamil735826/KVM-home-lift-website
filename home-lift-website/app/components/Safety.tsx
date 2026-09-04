import {
  ShieldCheck,
  Volume2,
  Zap,
  Home,
  Award,
  Users,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Safety Focused",
    text: "Safety is a core consideration throughout design, installation and testing.",
  },
  {
    icon: Volume2,
    title: "Smooth & Silent",
    text: "Designed to provide a comfortable and quiet ride experience.",
  },
  {
    icon: Zap,
    title: "Single-Phase Power",
    text: "Selected KVM residential lift solutions are designed to work with single-phase power.",
  },
  {
    icon: Home,
    title: "Space Saving",
    text: "Compact lift solutions designed for homes where efficient use of space matters.",
  },
  {
    icon: Award,
    title: "Quality",
    text: "Quality-focused engineering, materials and installation practices.",
  },
  {
    icon: Users,
    title: "Designed for Everyone",
    text: "Residential vertical mobility that can make everyday movement more convenient.",
  },
];

export default function Safety() {
  return (
    <section id="safety" className="bg-slate-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
            Comfort • Safety • Quality
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Built around your peace of mind.
          </h2>

          <p className="mt-5 leading-7 text-white/60">
            Every residential lift solution should combine convenience,
            thoughtful engineering and safety-focused installation.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="bg-slate-950 p-8 transition hover:bg-white/5"
              >
                <Icon className="text-amber-500" size={32} />

                <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  {feature.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}