"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Stethoscope } from "lucide-react";
import { locations, organs } from "@/lib/site";
import { openBooking } from "@/lib/events";

export const concernOptions = [
  ...organs.map((o) => o.name),
  "Liver transplant evaluation",
  "Endoscopy or colonoscopy",
  "EUS (endoscopic ultrasound)",
  "Not sure",
];

const select =
  "w-full appearance-none bg-transparent py-1 font-medium text-ink outline-none";

export default function QuickBook() {
  const [concern, setConcern] = useState("");
  const [location, setLocation] = useState(locations[0].short);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        openBooking({ concern, location });
      }}
      className="reveal grid gap-3 rounded-[20px] bg-white p-4 shadow-[0_16px_40px_-24px_rgba(14,42,59,0.3)] ring-1 ring-line md:grid-cols-[1fr_1fr_auto] md:items-center md:gap-0 md:p-3"
      style={{ ["--d" as string]: "250ms" }}
      aria-label="Quick appointment"
    >
      <label className="flex items-center gap-3 rounded-xl px-4 py-2 md:border-r md:border-line">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-sky text-blue-deep">
          <Stethoscope className="size-5" aria-hidden />
        </span>
        <span className="w-full">
          <span className="block text-xs text-slate">What do you need help with?</span>
          <select value={concern} onChange={(e) => setConcern(e.target.value)} className={select}>
            <option value="">Choose a concern</option>
            {concernOptions.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </span>
      </label>
      <label className="flex items-center gap-3 rounded-xl px-4 py-2">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-mint text-green-deep">
          <MapPin className="size-5" aria-hidden />
        </span>
        <span className="w-full">
          <span className="block text-xs text-slate">Preferred hospital</span>
          <select value={location} onChange={(e) => setLocation(e.target.value)} className={select}>
            {locations.map((l) => (
              <option key={l.short}>{l.short}</option>
            ))}
          </select>
        </span>
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue px-7 py-4 font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-blue-deep active:scale-[0.98]"
      >
        Continue to booking
        <ArrowRight className="size-4" aria-hidden />
      </button>
    </form>
  );
}
