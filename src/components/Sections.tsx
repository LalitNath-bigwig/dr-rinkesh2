import Image from "next/image";
import {
  Award,
  CalendarCheck,
  Check,
  ChevronRight,
  Crosshair,
  Microscope,
  Plus,
  Search,
  Syringe,
} from "lucide-react";
import { awards, contact, doctor, faqs, memberships, organs, telHref, timeline, transplantSteps } from "@/lib/site";
import { BookButton, CountUp } from "./Motion";

const stagger = (i: number) => ({ ["--d" as string]: `${i * 80}ms` });

function SectionHead({ title, intro, center = false }: { title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`reveal ${center ? "mx-auto text-center" : ""} max-w-2xl`}>
      <h2 className="font-display text-3xl font-medium tracking-[-0.015em] sm:text-[2.5rem] sm:leading-[1.15]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-slate">{intro}</p>}
    </div>
  );
}

export function Stats() {
  const items = [
    { n: 17, suffix: "+", label: "Years treating digestive and liver disease" },
    { n: 4, suffix: "", label: "Awards for patient care and research" },
    { n: 2, suffix: "", label: "Fortis hospitals: Gurugram and Manesar" },
    { n: 2, suffix: "", label: "Senior fellowships at Medanta The Medicity" },
  ];
  return (
    <section aria-label="At a glance" className="bg-white py-14">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 lg:grid-cols-4 lg:px-8">
        {items.map((it, i) => (
          <div key={it.label} className="reveal border-l-2 border-sky-2 px-5" style={stagger(i)}>
            <dt className="sr-only">{it.label}</dt>
            <dd>
              <span className="block font-display text-4xl font-medium tabular-nums text-blue-deep sm:text-5xl">
                <CountUp to={it.n} suffix={it.suffix} />
              </span>
              <span className="mt-2 block max-w-[22ch] text-sm leading-snug text-slate">{it.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Conditions() {
  return (
    <section id="conditions" className="bg-cloud py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHead
          center
          title="Conditions Dr. Bansal treats"
          intro="From everyday acidity to complex liver disease. Find the part of your digestive system that is troubling you."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {organs.map((o, i) => (
            <article
              key={o.id}
              className="reveal group flex gap-5 rounded-[20px] bg-white p-6 ring-1 ring-line transition-[box-shadow] duration-200 hover:ring-blue/35"
              style={stagger(i % 3)}
            >
              <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-xl bg-sky ring-1 ring-line">
                <Image
                  src={`/images/organs/${o.id}.jpg`}
                  alt={`Illustration of the ${o.name.toLowerCase()}`}
                  fill
                  sizes="7rem"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-col">
                <h3 className="font-display text-lg font-medium">{o.name}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-slate">
                  {o.conditions.slice(0, 3).map((c) => (
                    <li key={c} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
                <BookButton
                  prefill={{ concern: o.name }}
                  className="mt-auto inline-flex items-center gap-1 self-start pt-4 text-sm font-semibold text-blue transition-colors duration-200 hover:text-blue-deep"
                >
                  Book for this
                  <ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </BookButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EusSpotlight() {
  const points = [
    { icon: Search, title: "Finds what scans miss", body: "Small tumours, cysts and stones, especially in the pancreas." },
    { icon: Crosshair, title: "Stages cancer accurately", body: "How deep a tumour has grown and whether lymph nodes are involved." },
    { icon: Microscope, title: "Biopsy without surgery", body: "EUS-guided needle sampling, the subject of his award-winning research." },
    { icon: Syringe, title: "Treats, not just looks", body: "Drains fluid after pancreatitis, opens blocked bile ducts, eases cancer pain." },
  ];
  return (
    <section id="eus" className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div className="reveal relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl">
            <Image
              src="/images/eus-clinic.jpg"
              alt="Doctors discussing scan images on a monitor"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent to-60%" />
            <div className="sonar absolute bottom-8 right-8 size-28" aria-hidden>
              <span />
              <span />
              <span />
              <i className="absolute inset-[38%] rounded-full bg-white" />
            </div>
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-5 py-4 shadow-[0_8px_24px_-12px_rgba(14,42,59,0.28)] ring-1 ring-line">
            <p className="text-xs text-slate">Research honours in EUS</p>
            <p className="font-display text-lg font-medium">Endo 2017 &amp; ISGCON 2017</p>
          </div>
        </div>

        <div>
          <p className="reveal text-[15px] font-semibold text-green-deep">His special skill</p>
          <div className="mt-3">
            <SectionHead
              title="Endoscopic ultrasound: a clearer look, without surgery"
              intro="A tiny ultrasound probe on the tip of the endoscope sits right beside the stomach wall, giving sharp pictures of the pancreas, bile ducts and liver that a scan from outside can't. Only a limited number of centres in India do interventional EUS regularly."
            />
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {points.map((p, i) => (
              <li key={p.title} className="reveal flex gap-3 border-t border-line pt-4" style={stagger(i)}>
                <p.icon className="mt-0.5 size-5 shrink-0 text-blue-deep" strokeWidth={1.75} aria-hidden />
                <span>
                  <span className="block font-semibold">{p.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Transplant() {
  return (
    <section id="transplant" className="bg-mint-soft py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead
              title="Liver transplant care, from first assessment to normal life"
              intro="Dr. Bansal trained in clinical and transplant hepatology at Medanta The Medicity, one of India's major liver transplant centres. He manages the medical side of the whole journey, for patients and for living donors in the family."
            />
            <BookButton
              prefill={{ concern: "Liver transplant evaluation" }}
              className="reveal mt-7 inline-flex items-center gap-2 rounded-full bg-green-deep px-6 py-3.5 font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#0f6141] active:scale-[0.98]"
            >
              <CalendarCheck className="size-5" aria-hidden />
              Book a transplant evaluation
            </BookButton>
          </div>
          <div className="reveal relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-span-5" style={stagger(1)}>
            <Image
              src="/images/care-hands.jpg"
              alt="Two people holding hands in support"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="reveal relative mt-14 grid gap-6 lg:grid-cols-5 lg:gap-4">
          <span className="journey-line absolute left-[10%] right-[10%] top-6 hidden h-0.5 bg-mint-2 lg:block" aria-hidden>
            <span className="block h-full origin-left bg-green" />
          </span>
          {transplantSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-white font-display text-lg font-medium tabular-nums text-green-deep ring-1 ring-mint-2">
                {i + 1}
              </span>
              <span>
                <span className="block font-display font-medium">{s.title}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-slate">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-8">
        <div className="reveal relative mx-auto w-full max-w-sm lg:col-span-4">
          <div className="relative aspect-[373/547] overflow-hidden rounded-3xl bg-sky ring-1 ring-line">
            <Image src={contact.studioPortrait} alt={doctor.name} fill sizes="24rem" className="object-cover" />
          </div>
        </div>

        <div className="lg:col-span-8">
          <SectionHead
            title={`Meet ${doctor.name}`}
            intro={`${doctor.role}, ${doctor.hospital}. He covers the full range of digestive and liver care, from everyday stomach problems to complex liver disease and transplant care, and has led his unit at Fortis since August 2017.`}
          />

          <ol className="reveal mt-8 grid gap-x-8 sm:grid-cols-2">
            {timeline.map((t) => (
              <li key={t.year + t.text} className="flex gap-4 border-t border-line py-4">
                <span className="w-20 shrink-0 font-display text-sm font-medium tabular-nums text-blue-deep">{t.year}</span>
                <span className="text-sm leading-relaxed">{t.text}</span>
              </li>
            ))}
          </ol>

          <div className="reveal mt-6">
            <p className="text-sm text-slate">Member of</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {memberships.map((m) => (
                <li key={m} className="rounded-full bg-sky px-3.5 py-1.5 text-sm">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-5 lg:px-8">
        <h3 className="reveal font-display text-xl font-medium">Awards and recognition</h3>
        <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => (
            <article key={a.title} className="reveal border-t-2 border-sky-2 pt-5" style={stagger(i)}>
              <p className="flex items-center gap-2 text-sm font-medium tabular-nums text-slate">
                <Award className="size-4 text-[#b7791f]" aria-hidden />
                {a.year}
              </p>
              <h4 className="mt-2 font-display font-medium leading-snug">{a.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate">{a.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-cloud py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHead title="Questions patients often ask" />
          <div className="reveal relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/reception.jpg" alt="Bright hospital reception desk" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <p className="reveal mt-5 text-slate">
            Still unsure?{" "}
            <a href={telHref} className="font-semibold text-blue-deep underline-offset-2 hover:underline">
              Call {contact.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="space-y-3 lg:col-span-7">
          {faqs.map((f, i) => (
            <details key={f.q} className="reveal group rounded-2xl bg-white ring-1 ring-line transition-shadow duration-200 open:ring-blue/30" style={stagger(i)} open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5 font-display font-medium">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky text-blue-deep transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45">
                  <Plus className="size-4" aria-hidden />
                </span>
              </summary>
              <p className="max-w-[62ch] px-6 pb-6 leading-relaxed text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
