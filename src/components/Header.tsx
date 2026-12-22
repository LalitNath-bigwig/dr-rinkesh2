"use client";

import { useEffect, useState } from "react";
import { Clock3, MapPin, Menu, Phone, Siren, X } from "lucide-react";
import { contact, telHref } from "@/lib/site";

const links = [
  { href: "#conditions", label: "Conditions" },
  { href: "#eus", label: "EUS" },
  { href: "#procedures", label: "Procedures" },
  { href: "#transplant", label: "Liver transplant" },
  { href: "#about", label: "About doctor" },
];

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid size-10 place-items-center rounded-[10px] bg-blue text-white" aria-hidden>
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
          <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap font-display text-base font-medium">Dr. Rinkesh Bansal</span>
        <span className="hidden text-xs text-slate sm:block">Gastroenterologist &amp; Liver Specialist</span>
      </span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-ink text-[13px] text-white/85">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <p className="flex items-center gap-2">
            <Siren className="size-3.5 text-[#ff8a7a]" aria-hidden />
            Emergency? Call{" "}
            <a href="tel:112" className="font-semibold text-white underline-offset-2 hover:underline">
              112
            </a>
          </p>
          <div className="hidden items-center gap-6 md:flex">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden />
              FMRI Gurugram &amp; Fortis Manesar
            </span>
            <span className="flex items-center gap-1.5">
              <Clock3 className="size-3.5" aria-hidden />
              OPD by appointment
            </span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 bg-white/90 backdrop-blur transition-shadow duration-200 ${
          scrolled ? "shadow-[0_1px_0_var(--color-line),0_8px_24px_-16px_rgba(14,42,59,0.25)]" : ""
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
          <a href="#top" aria-label="Dr. Rinkesh Bansal, home">
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[15px] text-slate">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="py-2 transition-colors duration-200 hover:text-blue-deep">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={telHref} className="hidden items-center gap-2.5 pr-2 xl:flex">
              <span className="grid size-10 place-items-center rounded-full bg-sky text-blue-deep">
                <Phone className="size-4" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-slate">Call for appointment</span>
                <span className="block text-sm font-semibold">{contact.phoneDisplay}</span>
              </span>
            </a>
            <a
              href="#book"
              className="rounded-full bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-blue-deep active:scale-[0.98]"
            >
              Book<span className="hidden sm:inline"> appointment</span>
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full bg-sky text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
            <ul className="mx-auto max-w-7xl px-5 py-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-3.5 font-display text-lg last:border-0"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
