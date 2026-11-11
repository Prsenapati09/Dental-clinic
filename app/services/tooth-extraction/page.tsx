"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  CalendarDays,
  ShieldCheck,
  ShieldPlus,
  Leaf,
  ClipboardList,
  Syringe,
  Wrench,
  Scissors,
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
  // Banner - Actual tooth extraction procedure
  banner:
    "https://images.unsplash.com/photo-1758206524132-72a2aa6639e2?w=1200&auto=format&fit=crop&q=85",

  // Main - Dental examination before extraction
  main:
    "https://images.unsplash.com/photo-1758653500342-5476c8ec3da6?w=900&auto=format&fit=crop&q=85",

  // Before - Damaged tooth model
  before:
    "https://images.unsplash.com/photo-1777793389944-f7165259a05c?w=600&auto=format&fit=crop&q=85",

  // After - Dental X-ray / oral health reference
  after:
    "https://images.unsplash.com/photo-1522849696084-818b29dfe210?w=600&auto=format&fit=crop&q=85",

  // CTA - Dentist consultation
  cta:
    "https://images.unsplash.com/photo-1777331903190-341a3dd0441b?w=600&auto=format&fit=crop&q=85",
};

const highlights = [
  { icon: <FaTooth size={32} />, text: "Relieves\nPain & Discomfort" },
  { icon: <ShieldCheck size={34} strokeWidth={1.5} />, text: "Prevents\nFurther Infection" },
  { icon: <Leaf size={34} strokeWidth={1.5} />, text: "Protects\nOverall Oral Health" },
  { icon: <CalendarDays size={34} strokeWidth={1.5} />, text: "Quick &\nSafe Procedure" },
];

const needed = [
  "Severe tooth decay that cannot be treated.",
  "Persistent infection or abscess.",
  "Crowded teeth (e.g., for braces treatment).",
  "A damaged or broken tooth.",
  "Wisdom teeth causing pain or alignment issues.",
];

const types = [
  {
    icon: <FaTooth size={34} />,
    title: "Simple Extraction",
    text: "Removal of a visible tooth, usually done under local anesthesia.",
  },
  {
    icon: <Scissors size={34} strokeWidth={1.5} />,
    title: "Surgical Extraction",
    text: "A minor surgical procedure for teeth that are not fully erupted (e.g., wisdom teeth).",
  },
];

const steps = [
  {
    no: "01",
    icon: <ClipboardList size={34} strokeWidth={1.5} />,
    title: "Consultation & Evaluation",
    text: "We examine your tooth with X-ray (if needed) and decide the best approach.",
  },
  {
    no: "02",
    icon: <Syringe size={34} strokeWidth={1.5} />,
    title: "Local Anesthesia",
    text: "The area is numbed to ensure a painless and comfortable experience.",
  },
  {
    no: "03",
    icon: <Wrench size={34} strokeWidth={1.5} />,
    title: "Tooth Removal",
    text: "The tooth is carefully loosened and removed from its socket.",
  },
  {
    no: "04",
    icon: <ShieldPlus size={34} strokeWidth={1.5} />,
    title: "Aftercare & Recovery",
    text: "We provide proper care instructions for fast and safe healing.",
  },
];

const faqs = [
  {
    q: "Is tooth extraction painful?",
    a: "The area is numbed with local anesthesia, so you should not feel pain during the procedure. You may feel pressure, and mild soreness afterwards is normal and usually settles in a few days.",
  },
  {
    q: "How long does the procedure take?",
    a: "A simple extraction often takes only a few minutes to around half an hour. Surgical extractions, such as impacted wisdom teeth, can take longer.",
  },
  {
    q: "How long does it take to heal?",
    a: "The gum usually heals over a week or two, and the bone takes longer to fully heal. Your dentist will tell you what to expect for your case.",
  },
  {
    q: "What should I avoid after extraction?",
    a: "Avoid rinsing hard, spitting, using a straw, smoking and very hot or hard foods for the first day or so, and follow the instructions your dentist gives you.",
  },
  {
    q: "Are wisdom teeth extractions safe?",
    a: "Yes. It is a common procedure when done by a qualified dentist after proper examination and X-rays. Your dentist will explain any risks that apply to you.",
  },
];

export default function ToothExtractionPage() {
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
            <span>Tooth Extraction</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">Tooth Extraction</h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            A safe, comfortable, and effective procedure to remove a damaged, decayed, or problematic tooth and protect your overall oral health.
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

      {/* WHAT IS TOOTH EXTRACTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <img
          src={images.main}
          alt="Tooth extraction with dental forceps"
          className="h-80 w-full rounded-2xl bg-slate-100 object-cover shadow-md"
        />
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Is Tooth Extraction?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Tooth extraction is a dental procedure in which a tooth is carefully removed from its socket in the bone. It is often recommended when a tooth is severely decayed, infected, damaged, or causing crowding or other oral health problems.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            When Is a Tooth Extraction Needed?
          </h3>
          <ul className="mt-4 space-y-2.5">
            {needed.map((r) => (
              <li key={r} className="flex items-center gap-3 text-sm text-slate-800">
                <CircleCheck size={22} className="shrink-0 text-[#0b7a75]" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TYPES */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid items-center gap-6 rounded-2xl bg-[#e4f5f2] p-6 lg:grid-cols-[1fr_1.4fr_1.4fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#0b3a52]">
              Types of Tooth Extraction
            </h2>
            <div className="mt-3 h-0.5 w-10 bg-[#0b7a75]" />
          </div>
          {types.map((t) => (
            <div key={t.title} className="flex items-center gap-4 text-[#0b7a75] lg:border-l lg:border-slate-300 lg:pl-6">
              <span className="shrink-0">{t.icon}</span>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0b3a52]">{t.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">The Treatment Process</h2>
        <p className="mt-1 text-sm text-slate-700">
          A safe and step-by-step procedure, focused on your comfort and quick recovery.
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
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">
            Before &amp; After <span className="text-xl">(Example)</span>
          </h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="relative mt-5 grid grid-cols-2 gap-3">
            <div className="relative">
              <img
                src={images.before}
                alt="Before tooth extraction"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-44"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                Before
              </span>
            </div>
            <div className="relative">
              <img
                src={images.after}
                alt="After tooth extraction"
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
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Tooth Extraction</h2>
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
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Need a Tooth Extraction?</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a consultation with our dental expert and get safe, gentle, and effective treatment.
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