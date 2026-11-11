"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  CalendarDays,
  ShieldCheck,
  Leaf,
  Sparkles,
  Droplets,
  ClipboardList,
  CircleCheck,
  ArrowRight,
} from "lucide-react";
import { FaWhatsapp, FaTooth } from "react-icons/fa";

const WA = "https://wa.me/919876543210";

/*
  Replace every URL below with your Unsplash image.
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
*/
const images = {
  // Banner - Professional dental scaling and cleaning
  banner:
    "https://images.unsplash.com/photo-1766338390573-ec092d69cdcb?w=1200&auto=format&fit=crop&q=85",

  // Diagram Before - Dental plaque / tartar care
  diagramBefore:
    "https://images.unsplash.com/photo-1644353740797-b85ffb378b3a?w=600&auto=format&fit=crop&q=85",

  // Diagram After - Clean dental model
  diagramAfter:
    "https://images.unsplash.com/photo-1633690015214-462c5b6809cb?w=600&auto=format&fit=crop&q=85",

  // Before - Close-up of teeth
  before:
    "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=85",

  // After - Healthy smile
  after:
    "https://images.unsplash.com/photo-1758710199830-a679965cdbf4?w=600&auto=format&fit=crop&q=85",

  // CTA - Dental clinic setting
  cta:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=85",
};
const highlights = [
  { icon: <FaTooth size={32} />, text: "Removes\nPlaque & Tartar" },
  { icon: <ShieldCheck size={34} strokeWidth={1.5} />, text: "Prevents\nGum Disease" },
  { icon: <Leaf size={34} strokeWidth={1.5} />, text: "Fresher\nBreath" },
  { icon: <Sparkles size={34} strokeWidth={1.5} />, text: "Brighter\n& Cleaner Smile" },
];

const when: ReactNode[] = [
  "If you have plaque or tartar buildup.",
  "If your gums bleed while brushing.",
  "If you notice bad breath (halitosis).",
  <>
    As a preventive care <strong className="font-bold text-[#0b3a52]">every 6 months</strong>.
  </>,
];

const benefits = [
  { icon: <FaTooth size={28} />, text: "Keeps Teeth\n& Gums Healthy" },
  { icon: <ShieldCheck size={30} strokeWidth={1.5} />, text: "Prevents\nCavities" },
  { icon: <Leaf size={30} strokeWidth={1.5} />, text: "Reduces\nBad Breath" },
  { icon: <Sparkles size={30} strokeWidth={1.5} />, text: "Removes\nSurface Stains" },
  { icon: <CalendarDays size={30} strokeWidth={1.5} />, text: "Supports\nLong-Term Oral Health" },
];

const steps = [
  {
    no: "01",
    icon: <ClipboardList size={34} strokeWidth={1.5} />,
    title: "Oral Examination",
    text: "We check your teeth and gums to assess your oral health.",
  },
  {
    no: "02",
    icon: <Droplets size={34} strokeWidth={1.5} />,
    title: "Scaling",
    text: "Removal of plaque and tartar from above and below the gumline.",
  },
  {
    no: "03",
    icon: <FaTooth size={30} />,
    title: "Polishing",
    text: "Gently polishes your teeth to remove surface stains and make them smooth.",
  },
  {
    no: "04",
    icon: <ShieldCheck size={34} strokeWidth={1.5} />,
    title: "Care Advice",
    text: "Personalized tips to keep your teeth clean and healthy for longer.",
  },
];

const faqs = [
  {
    q: "Is teeth cleaning painful?",
    a: "Most people find it comfortable. You may feel mild sensitivity, especially if your gums are inflamed or you have a lot of buildup. Tell your dentist if you feel discomfort so they can adjust.",
  },
  {
    q: "How often should I get my teeth cleaned?",
    a: "For most people, a professional cleaning every six months is recommended. Your dentist may suggest more frequent visits if you have gum problems.",
  },
  {
    q: "How long does the procedure take?",
    a: "A routine cleaning is usually completed in one visit and typically takes around 30 to 45 minutes, depending on how much buildup there is.",
  },
  {
    q: "Will it make my teeth whiter?",
    a: "Cleaning removes surface stains, so your teeth often look brighter. It is not the same as whitening, which changes the natural shade of the teeth.",
  },
  {
    q: "Is teeth cleaning safe?",
    a: "Yes. Professional cleaning is a routine, safe procedure done with sterilized instruments, and it helps protect your teeth and gums.",
  },
];

export default function TeethCleaningPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="text-slate-800 bg-white">
      {/* BANNER */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#d3eef6] via-[#e3f4f8] to-[#e8f5fa]">
        <img
          src={images.banner}
          alt=""
          className="absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover mask-[linear-gradient(to_right,transparent,black_35%)] md:block"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-10">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-800">
            <Link href="/" className="hover:text-[#0b5d57]">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-[#0b5d57]">Services</Link>
            <ChevronRight size={14} />
            <span>Teeth Cleaning</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">Teeth Cleaning</h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            Professional dental cleaning (scaling &amp; polishing) to remove plaque, tartar, and stains for a healthier, fresher smile.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <a
              href={WA}
              className="flex items-center gap-2 rounded-full bg-[#0b5d57] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#094a45]"
            >
              <FaWhatsapp size={18} /> Book Appointment
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 rounded-full border border-[#0b5d57] bg-white px-6 py-3 text-sm font-semibold text-[#0b3a52] transition hover:bg-[#f0faf9]"
            >
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-6 pt-6">
        <div className="grid gap-5 rounded-2xl bg-[#e8f5f4] px-6 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="flex items-center justify-center gap-4 text-[#0b7a75] lg:border-l lg:border-slate-300 lg:first:border-l-0"
            >
              {h.icon}
              <p className="whitespace-pre-line text-sm font-bold leading-snug text-[#0b3a52]">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT IS TEETH CLEANING */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <div className="relative grid h-72 grid-cols-2 overflow-hidden rounded-2xl bg-slate-100 shadow-md">
          <img src={images.diagramBefore} alt="Teeth before cleaning" className="h-full w-full object-cover" />
          <img src={images.diagramAfter} alt="Teeth after cleaning" className="h-full w-full object-cover" />
          <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white" />
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0b3a52] shadow-md">
            <ArrowRight size={18} />
          </span>
          <span className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-3 py-1.5 text-xs leading-tight shadow">
            <strong className="block text-[#0b3a52]">Before</strong>
            (Plaque &amp; Tartar)
          </span>
          <span className="absolute bottom-4 right-4 rounded-xl bg-white/95 px-3 py-1.5 text-xs leading-tight shadow">
            <strong className="block text-[#0b3a52]">After</strong>
            (Clean &amp; Smooth)
          </span>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Is Teeth Cleaning?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Teeth cleaning, also known as scaling and polishing, is a preventive dental procedure that removes plaque, tartar (hardened deposits), and surface stains from your teeth, helping you maintain healthy gums and a brighter smile.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            When Should You Get Teeth Cleaning?
          </h3>
          <ul className="mt-4 space-y-2.5">
            {when.map((r, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-slate-800">
                <CircleCheck size={22} className="shrink-0 text-[#0b7a75]" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid items-center gap-6 rounded-2xl bg-[#e4f5f2] p-6 lg:grid-cols-[1.2fr_repeat(5,1fr)]">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#0b3a52]">
              Benefits of Teeth Cleaning
            </h2>
            <div className="mt-3 h-0.5 w-10 bg-[#0b7a75]" />
          </div>
          {benefits.map((b, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 text-center text-[#0b7a75] lg:border-l lg:border-slate-300"
            >
              {b.icon}
              <p className="whitespace-pre-line text-xs font-semibold leading-snug text-[#0b3a52]">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">The Treatment Process</h2>
        <p className="mt-1 text-sm text-slate-700">
          A quick, comfortable, and safe procedure, usually completed in one visit.
        </p>
        <div className="mt-5 grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
          {steps.map((s, i) => (
            <Fragment key={s.no}>
              <div className="relative rounded-xl border border-slate-100 bg-[#f4fafc] px-5 py-5 text-center shadow-sm">
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#d3f0ea] text-sm font-bold text-[#0b3a52]">
                  {s.no}
                </span>
                <div className="flex justify-center text-[#0b7a75]">{s.icon}</div>
                <h3 className="mt-2 text-sm font-bold text-[#0b3a52]">{s.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{s.text}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden items-center text-[#0b7a75] lg:flex">
                  <ArrowRight size={20} />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      {/* BEFORE/AFTER + FAQ */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-10 lg:grid-cols-[1.1fr_1fr] lg:divide-x lg:divide-slate-200">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">Before &amp; After</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="relative mt-5 grid grid-cols-2 gap-3">
            <div className="relative">
              <img
                src={images.before}
                alt="Before teeth cleaning"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-44"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                Before
              </span>
            </div>
            <div className="relative">
              <img
                src={images.after}
                alt="After teeth cleaning"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-44"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                After
              </span>
            </div>
            <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-700 shadow-md">
              <ArrowRight size={16} />
            </span>
          </div>
        </div>

        <div className="lg:pl-10">
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Teeth Cleaning</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="mt-5 space-y-2.5">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-md">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-xs font-bold text-[#0b3a52] md:text-[13px]"
                  >
                    {f.q}
                    <ChevronDown
                      size={16}
                      className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-3 text-xs leading-relaxed text-slate-700">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <div className="grid items-center gap-6 overflow-hidden rounded-2xl bg-linear-to-r from-[#0b5a7a] to-[#0b4a6f] text-white lg:grid-cols-[1fr_2fr_1fr]">
          <img
            src={images.cta}
            alt=""
            className="hidden h-full max-h-40 w-full object-cover mask-[linear-gradient(to_right,black_60%,transparent)] lg:block"
          />
          <div className="px-8 py-6 lg:px-0">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Keep Your Smile Healthy &amp; Fresh</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a teeth cleaning session with our dentist and maintain better oral health for the long term.
            </p>
          </div>
          <div className="px-8 pb-6 lg:border-l lg:border-white/30 lg:p-8">
            <a
              href={WA}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0b4a62] transition hover:bg-slate-100"
            >
              <FaWhatsapp size={18} className="text-green-600" /> Book Appointment
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}