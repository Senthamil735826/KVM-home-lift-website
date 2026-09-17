import Image from "next/image";
import { Factory, Ruler, Settings, BadgeCheck } from "lucide-react";

const points = [
  {
    icon: Factory,
    title: "Manufacturing & Engineering",
    text: "Focused on delivering residential lift solutions with careful engineering and quality-focused manufacturing.",
  },
  {
    icon: Ruler,
    title: "Space-Saving Design",
    text: "Compact home lift solutions designed to make efficient use of available space.",
  },
  {
    icon: Settings,
    title: "Customised Solutions",
    text: "Home lift designs can be planned according to the requirements and conditions of each home.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Focus",
    text: "We focus on dependable materials, careful installation and professional service.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-slate-50 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        {/* Image */}
        <div className="relative overflow-hidden rounded-3xl">
          <Image
            src="/images/install-team.jpg"
            alt="KVM Home Lift installation team in Chennai"
            width={900}
            height={900}
            className="h-[600px] w-full object-cover"
          />
        </div>

        {/* Content */}
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            About KVM Home Lift
          </p>

          <h2 className="mt-3 text-4xl font-bold text-slate-950 md:text-5xl">
            Reliable Home Lift Solutions for Modern Homes.
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            KVM Home Lift specialises in residential elevator manufacturing
            and engineering, providing practical home lift solutions for new
            and existing homes in Chennai. Our solutions focus on safety,
            comfort, space efficiency and reliable service.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {points.map((point) => {
              const Icon = point.icon;

              return (
                <div key={point.title}>
                  <Icon className="text-amber-600" size={28} />

                  <h3 className="mt-3 font-bold">{point.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {point.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}