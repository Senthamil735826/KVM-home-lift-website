"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {
    question: "Can a home lift be installed in an existing house?",
    answer:
      "Yes. KVM Home Lift provides solutions for both new and existing homes. The final installation requirements depend on the building and site conditions.",
  },
  {
    question: "How much space is required?",
    answer:
      "Some KVM solutions can be planned for compact spaces such as 3 × 3 feet. Exact space requirements should be confirmed during the site assessment.",
  },
  {
    question: "Do home lifts require major civil work?",
    answer:
      "The amount of civil work depends on the selected lift model and the existing building conditions. Our team can assess the site and explain the requirements.",
  },
  {
    question: "Can the lift design be customised?",
    answer:
      "Yes. Design, finishes and other requirements can be discussed based on the selected model and the needs of your home.",
  },
  {
    question: "Do you provide installation and testing?",
    answer:
      "Yes. Our process includes installation followed by testing and safety checks before handover.",
  },
  {
    question: "Do you provide after-sales support?",
    answer:
      "Yes. KVM provides service and maintenance support after installation.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            FAQ
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Questions, answered.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
          {questions.map((item, index) => {
            const isOpen = active === index;

            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left"
                >
                  <span className="font-semibold text-slate-950">
                    {item.question}
                  </span>

                  {isOpen ? (
                    <Minus className="shrink-0 text-amber-600" />
                  ) : (
                    <Plus className="shrink-0 text-amber-600" />
                  )}
                </button>

                {isOpen && (
                  <p className="max-w-3xl pb-6 leading-7 text-slate-600">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}