import Image from "next/image";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { contact, doctor, waHref } from "@/lib/site";
import QuickBook from "./QuickBook";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line bg-haze">
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-24 pt-10 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:pb-20 lg:pt-7">
        <div className="reveal">
          <p className="text-[15px] font-semibold text-blue-deep">
            Director &amp; Unit Head, Gastroenterology
            <span className="block font-medium text-slate sm:inline">
              <span className="hidden sm:inline" aria-hidden> · </span>
              FMRI Gurugram
            </span>
          </p>

          <h1 className="mt-4 max-w-[20ch] font-display text-[2rem] font-medium leading-[1.12] tracking-[-0.015em] sm:text-[2.5rem] lg:text-[2.85rem]">
            Clear answers for stomach, liver and pancreas problems
          </h1>

          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-slate sm:text-lg">
            With 17 years in gastroenterology, {doctor.name} finds and treats digestive and liver
            problems with endoscopy and endoscopic ultrasound, often without open surgery.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-7 py-3.5 font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-blue-deep active:scale-[0.98]"
            >
              <CalendarCheck className="size-5" aria-hidden />
              Book an appointment
            </a>
            <a
              href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-green-deep ring-1 ring-mint-2 transition-[box-shadow,transform] duration-200 hover:ring-green active:scale-[0.98]"
            >
              <MessageCircle className="size-5" aria-hidden />
              Chat on WhatsApp
            </a>
          </div>

          <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div>
              <dt className="text-slate">Trained at</dt>
              <dd className="font-medium">Sir Ganga Ram &amp; Medanta</dd>
            </div>
            <div>
              <dt className="text-slate">Degrees</dt>
              <dd className="font-medium">MBBS, MD, DNB (Gastro)</dd>
            </div>
            <div>
              <dt className="text-slate">Consults in</dt>
              <dd className="font-medium">English and Hindi</dd>
            </div>
          </dl>
        </div>

        {/* Portrait: cut-out photo rising out of a soft circle */}
        <div className="reveal relative mx-auto h-[24rem] w-full max-w-[30rem] sm:h-[28rem] lg:h-[min(29rem,calc(100svh-15rem))]" style={{ ["--d" as string]: "150ms" }}>
          {/* Signature: the portrait sits in a scan circle with two echo rings, borrowed from EUS imaging */}
          <div className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2 rounded-full bg-sky-2" />
          <div className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_100%,var(--color-mint-2)_0%,transparent_62%)]" />
          <div className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2 origin-bottom scale-[1.07] rounded-full border border-blue/15" />
          <div className="absolute bottom-0 left-1/2 aspect-square h-[88%] -translate-x-1/2 origin-bottom scale-[1.14] rounded-full border border-blue/8" />
          <div className="absolute inset-x-0 bottom-0 h-full [clip-path:inset(-20%_0_0_0_round_0_0_50%_50%)]">
            <Image
              src={contact.portrait}
              alt={`${doctor.name}, gastroenterologist`}
              fill
              priority
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="object-contain object-bottom"
            />
          </div>

        </div>
      </div>

      <div className="relative mx-auto -mt-14 max-w-7xl px-5 pb-4 lg:px-8">
        <QuickBook />
      </div>
    </section>
  );
}
