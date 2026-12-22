"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Clock3, HeartPulse } from "lucide-react";
import { openBooking } from "@/lib/events";

const procedures = [
  {
    id: "upper",
    name: "Upper GI endoscopy",
    concern: "Endoscopy or colonoscopy",
    image: "/images/procedure-suite.jpg",
    alt: "A clean, bright procedure room",
    how: "A thin, flexible tube with a camera is passed gently through the mouth to look at the food pipe, stomach and first part of the intestine.",
    usedFor: ["Acidity and reflux", "Ulcers and bleeding", "Swallowing problems", "Food pipe and stomach checks"],
  },
  {
    id: "colon",
    name: "Colonoscopy",
    concern: "Endoscopy or colonoscopy",
    image: "/images/consultation.jpg",
    alt: "A doctor explaining a report to a patient",
    how: "A thin camera is passed through the back passage to examine the large intestine. Polyps can be removed in the same sitting.",
    usedFor: ["Blood in stool", "Changes in bowel habit", "Polyp removal", "Colon cancer screening"],
  },
  {
    id: "ercp",
    name: "ERCP",
    concern: "Gallbladder and bile ducts",
    image: "/images/eus-imaging.jpg",
    alt: "Doctors reviewing imaging on screens",
    how: "A special endoscope reaches the openings of the bile and pancreatic ducts, guided by X-ray, to clear or open them.",
    usedFor: ["Removing bile duct stones", "Placing stents in blocked ducts", "Jaundice from blocked bile flow"],
  },
];

export default function ProcedureTabs() {
  const [active, setActive] = useState(procedures[0].id);
  const p = procedures.find((x) => x.id === active)!;

  return (
    <section id="procedures" className="bg-cloud py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium tracking-[-0.015em] sm:text-[2.5rem] sm:leading-[1.15]">
              Procedures that avoid open surgery
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">
              No cuts, usually light sedation, and most patients go home the same day.
            </p>
          </div>
          <div role="tablist" aria-label="Procedures" className="flex flex-wrap gap-2 rounded-full bg-white p-1.5 ring-1 ring-line">
            {procedures.map((x) => (
              <button
                key={x.id}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={x.id === active}
                aria-controls="procedure-panel"
                onClick={() => setActive(x.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  x.id === active ? "bg-blue text-white" : "text-slate hover:bg-sky hover:text-ink"
                }`}
              >
                {x.name}
              </button>
            ))}
          </div>
        </div>

        <div
          id="procedure-panel"
          role="tabpanel"
          aria-labelledby={`tab-${p.id}`}
          className="reveal mt-10 grid overflow-hidden rounded-3xl bg-white ring-1 ring-line lg:grid-cols-2"
        >
          <div key={p.id} className="relative min-h-64 animate-[fadeIn_0.4s_var(--ease-out)] lg:min-h-[26rem]">
            <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div key={`${p.id}-text`} className="animate-[fadeIn_0.4s_var(--ease-out)] p-7 sm:p-10">
            <h3 className="font-display text-2xl font-medium">{p.name}</h3>
            <p className="mt-3 leading-relaxed text-slate">{p.how}</p>
            <p className="mt-7 text-sm font-semibold">Used for</p>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {p.usedFor.map((u) => (
                <li key={u} className="flex gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                  {u}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1.5 text-green-deep">
                <HeartPulse className="size-4" aria-hidden />
                Light sedation, no cuts
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-sky px-3.5 py-1.5 text-blue-deep">
                <Clock3 className="size-4" aria-hidden />
                Often same-day discharge
              </span>
            </div>
            <button
              type="button"
              onClick={() => openBooking({ concern: p.concern })}
              className="mt-8 rounded-full bg-blue px-6 py-3.5 font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-blue-deep active:scale-[0.98]"
            >
              Ask about {p.name}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
