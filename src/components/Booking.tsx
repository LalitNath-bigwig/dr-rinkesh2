"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { contact, doctor, locations, telHref, waHref } from "@/lib/site";
import { BOOK_EVENT, type BookingPrefill } from "@/lib/events";
import { concernOptions } from "./QuickBook";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-cloud px-4 py-3 text-base outline-none transition-[border-color,background-color,box-shadow] duration-200 focus:border-blue focus:bg-white focus:ring-4 focus:ring-blue/10";

const steps = [
  "Send your details using this form, or call or WhatsApp the clinic.",
  "The clinic team calls you back to fix a time that suits you.",
  "Visit Dr. Bansal at FMRI Gurugram or Fortis Manesar, with your reports.",
];

export default function Booking() {
  const [concern, setConcern] = useState("");
  const [location, setLocation] = useState(locations[0].short);
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<BookingPrefill>).detail;
      if (d.concern) setConcern(d.concern);
      if (d.location) setLocation(d.location);
    };
    window.addEventListener(BOOK_EVENT, onPrefill);
    return () => window.removeEventListener(BOOK_EVENT, onPrefill);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setSummary(
      `Hello, I would like an appointment with ${doctor.name}.\nName: ${data.name}\nPhone: ${data.phone}\nConcern: ${data.concern}\nHospital: ${data.location}${data.message ? `\nDetails: ${data.message}` : ""}`,
    );
    setStatus("sending");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="book" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="on-dark reveal relative grid gap-10 overflow-hidden rounded-[2rem] bg-blue-deep p-6 sm:p-12 lg:grid-cols-12">

          <div className="relative text-white lg:col-span-5">
            <h2 className="font-display text-3xl font-medium tracking-[-0.015em] sm:text-[2.5rem] sm:leading-[1.15]">
              Book your consultation
            </h2>
            <p className="mt-4 text-lg text-white/85">A short form, then a call back from the clinic</p>
            <ol className="mt-8 space-y-5">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/12 font-display font-medium tabular-nums ring-1 ring-white/25">
                    {i + 1}
                  </span>
                  <span className="pt-1.5 text-white/90">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-blue-deep transition-[background-color,transform] duration-200 hover:bg-sky active:scale-[0.98]"
              >
                <Phone className="size-4" aria-hidden />
                {contact.phoneDisplay}
              </a>
              <a
                href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-ink transition-[background-color,transform] duration-200 hover:bg-[#1fbd5a] active:scale-[0.98]"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="[&_:focus-visible]:outline-blue relative rounded-2xl bg-white p-6 sm:p-8 lg:col-span-7">
            {status === "sent" ? (
              <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center">
                <span className="grid size-16 place-items-center rounded-full bg-mint text-green-deep">
                  <CheckCircle2 className="size-8" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium">Request received</h3>
                <p className="mt-2 max-w-sm text-slate">
                  The clinic team will call you to confirm a time. For a faster reply, send the same request on WhatsApp.
                </p>
                <a
                  href={waHref(summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-deep px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#0f6141]"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Send on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Full name
                  <input name="name" required autoComplete="name" className={field} />
                </label>
                <label className="text-sm font-semibold">
                  Mobile number
                  <input
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="[0-9+\s\-]{10,15}"
                    title="Enter a 10-digit mobile number"
                    className={field}
                  />
                </label>
                <label className="text-sm font-semibold">
                  Concern
                  <select name="concern" required value={concern} onChange={(e) => setConcern(e.target.value)} className={field}>
                    <option value="" disabled>
                      Choose one
                    </option>
                    {concernOptions.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-semibold">
                  Hospital
                  <select name="location" value={location} onChange={(e) => setLocation(e.target.value)} className={field}>
                    {locations.map((l) => (
                      <option key={l.short}>{l.short}</option>
                    ))}
                  </select>
                </label>
                <label className="text-sm font-semibold sm:col-span-2">
                  Symptoms or reports <span className="font-normal text-slate">(optional)</span>
                  <textarea name="message" rows={3} className={field} />
                </label>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-full bg-blue px-8 py-4 font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-blue-deep active:scale-[0.99] disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending request" : "Request a call back"}
                  </button>
                  <p className="mt-3 text-center text-xs text-slate">Your details are only used to arrange your visit.</p>
                  {status === "error" && (
                    <p role="alert" className="mt-3 text-center text-sm text-red-700">
                      The request didn&rsquo;t go through. Call {contact.phoneDisplay} or{" "}
                      <a href={waHref(summary)} className="underline">
                        send it on WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
