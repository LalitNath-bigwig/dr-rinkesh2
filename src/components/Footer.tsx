"use client";

import { useEffect, useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { contact, doctor, locations, telHref, waHref } from "@/lib/site";
import { Logo } from "./Header";

const quick = [
  { href: "#conditions", label: "Conditions treated" },
  { href: "#eus", label: "Endoscopic ultrasound" },
  { href: "#procedures", label: "Procedures" },
  { href: "#transplant", label: "Liver transplant" },
  { href: "#about", label: "About the doctor" },
  { href: "#faq", label: "FAQs" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-slate">
            {doctor.role}, {doctor.hospital}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="font-display font-medium">Quick links</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate">
            {quick.map((q) => (
              <li key={q.href}>
                <a href={q.href} className="transition-colors duration-200 hover:text-blue-deep">
                  {q.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display font-medium">Where he consults</p>
          <ul className="mt-4 space-y-4 text-sm">
            {locations.map((l) => (
              <li key={l.name} className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-slate" aria-hidden />
                <span>
                  <span className="block font-semibold">{l.name}</span>
                  <span className="text-slate">{l.address}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-medium">Appointments</p>
          <a href={telHref} className="mt-4 flex items-center gap-2.5 text-sm font-semibold">
            <Phone className="size-4 text-slate" aria-hidden />
            {contact.phoneDisplay}
          </a>
          <a
            href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-2.5 text-sm font-semibold"
          >
            <MessageCircle className="size-4 text-slate" aria-hidden />
            WhatsApp the clinic
          </a>
          <a
            href="#book"
            className="mt-5 inline-flex rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-blue-deep active:scale-[0.98]"
          >
            Book appointment
          </a>
        </div>
      </div>
      <div className="mt-14 border-t border-line bg-cloud">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs leading-relaxed text-slate lg:px-8">
          The information on this site is general and does not replace a consultation. In an emergency, call 112 or go
          to the nearest emergency department.
          <span className="mt-1 block">
            Organ illustrations adapted from{" "}
            <a
              href="https://commons.wikimedia.org/wiki/Category:Blausen_Medical"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              Blausen Medical
            </a>{" "}
            (Blausen.com staff, 2014),{" "}
            <a
              href="https://creativecommons.org/licenses/by/3.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              CC BY 3.0
            </a>
            .
          </span>
        </p>
      </div>
    </footer>
  );
}

/** Call + WhatsApp as one tab stuck to the right edge, vertically centred, on every screen size. Slides in after the hero. */
export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const label =
    "max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width,padding] duration-300 ease-[var(--ease-out)] group-hover:max-w-52 group-hover:pl-4 group-focus-visible:max-w-52 group-focus-visible:pl-4";

  return (
    <nav
      aria-label="Contact the clinic"
      className={`fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-end gap-px drop-shadow-[0_8px_18px_rgba(14,42,59,0.22)] transition-[translate,opacity] duration-300 ease-[var(--ease-out)] ${
        visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"
      }`}
    >
      <a
        href={telHref}
        tabIndex={visible ? 0 : -1}
        aria-label={`Call ${contact.phoneDisplay}`}
        className="group flex h-13 items-center rounded-tl-2xl bg-blue text-white transition-colors hover:bg-blue-deep hover:rounded-l-2xl focus-visible:rounded-l-2xl"
      >
        <span className={label}>Call {contact.phoneDisplay}</span>
        <span className="grid size-13 shrink-0 place-items-center">
          <Phone className="size-5" aria-hidden />
        </span>
      </a>
      <a
        href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-label="WhatsApp us"
        className="group flex h-13 items-center rounded-bl-2xl bg-[#25D366] text-ink transition-colors hover:bg-[#1fbd5a] hover:rounded-l-2xl focus-visible:rounded-l-2xl"
      >
        <span className={label}>WhatsApp us</span>
        <span className="grid size-13 shrink-0 place-items-center">
          <MessageCircle className="size-5" aria-hidden />
        </span>
      </a>
    </nav>
  );
}
