"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  CalendarDays,
  ShieldCheck,
  Leaf,
  Smile,
  CircleCheck,
  Stethoscope,
  Sparkles,
  Crown,
  ArrowRight,
} from "lucide-react";
import { FaWhatsapp, FaTooth } from "react-icons/fa";

const WA = "https://wa.me/919876543210";

/*
  Replace every URL below with your Unsplash image.
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
*/
const images = {
  // Banner - Dentist performing a root canal procedure
  banner:
    "https://images.unsplash.com/photo-1758205307783-f31fe8499814?w=1200&auto=format&fit=crop&q=85",

  // Diagram - Damaged tooth / root canal problem
  diagram:
    "https://images.unsplash.com/photo-1777793389944-f7165259a05c?w=900&auto=format&fit=crop&q=85",

  // Before - Dental tooth model
  before:
    "https://images.unsplash.com/photo-1643386281892-f8417a49130e?w=600&auto=format&fit=crop&q=85",

  // After - Dental restoration model
  after:
    "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?w=600&auto=format&fit=crop&q=85",

  // CTA - Dental clinic / treatment setting
  cta:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=85",
};

const highlights = [
  { icon: <FaTooth size={32} />, text: "Relieves\nTooth Pain" },
  { icon: <ShieldCheck size={34} strokeWidth={1.5} />, text: "Saves Your\nNatural Tooth" },
  { icon: <CalendarDays size={34} strokeWidth={1.5} />, text: "Prevents\nFurther Infection" },
  { icon: <Leaf size={34} strokeWidth={1.5} />, text: "Safe, Modern\n& Comfortable" },
];

const needed = [
  "Severe or persistent tooth pain.",
  "Sensitivity to hot or cold that lasts long.",
  "Swelling or tenderness in the gums.",
  "A deep cavity that has reached the tooth nerve (pulp).",
];

const benefits = [
  { icon: <FaTooth size={30} />, text: "Relieves\nPain & Discomfort" },
  { icon: <Leaf size={32} strokeWidth={1.5} />, text: "Saves Your\nNatural Tooth" },
  { icon: <ShieldCheck size={32} strokeWidth={1.5} />, text: "Stops the\nSpread of Infection" },
  { icon: <CalendarDays size={32} strokeWidth={1.5} />, text: "Restores\nNormal Function" },
  { icon: <Smile size={32} strokeWidth={1.5} />, text: "Long-Lasting\nResults" },
];

const steps = [
  {
    no: "01",
    icon: <Stethoscope size={34} strokeWidth={1.5} />,
    title: "Examination & X-ray",
    text: "We check the tooth and take an X-ray to assess the infection.",
  },
  {
    no: "02",
    icon: <Sparkles size={34} strokeWidth={1.5} />,
    title: "Cleaning the Canal",
    text: "The infected pulp is removed and the canals are cleaned and disinfected.",
  },
  {
    no: "03",
    icon: <ShieldCheck size={34} strokeWidth={1.5} />,
    title: "Sealing the Tooth",
    text: "The cleaned canals are filled with a biocompatible material to prevent infection.",
  },
  {
    no: "04",
    icon: <Crown size={34} strokeWidth={1.5} />,
    title: "Final Restoration",
    text: "A dental crown or filling is placed to restore strength and function.",
  },
];

const faqs = [
  {
    q: "Is a root canal treatment painful?",
    a: "The procedure is done under local anaesthesia, so most patients feel little to no pain during it, similar to getting a filling. Mild soreness afterwards is normal and usually settles in a few days.",
  },
  {
    q: "How long does the procedure take?",
    a: "It depends on the tooth and how severe the infection is. Many cases are completed in one to two visits, and your dentist will tell you what to expect after examining the tooth.",
  },
  {
    q: "How many visits are required?",
    a: "Usually one to two visits for the root canal itself. A follow-up visit may be needed to place the final crown or filling.",
  },
  {
    q: "Can the tooth get infected again?",
    a: "It is uncommon when the tooth is properly sealed and restored, but it can happen if the restoration is delayed or new decay develops. Good oral hygiene and regular check-ups help prevent it.",
  },
  {
    q: "Do I need a crown after a root canal?",
    a: "Often yes, especially for back teeth, because a crown protects the treated tooth from cracking. Your dentist will advise what is best for your tooth.",
  },
];

export default function RootCanalPage() {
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
            <span>Root Canal Treatment</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">
            Root Canal Treatment
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            A safe and effective treatment to save your natural tooth, relieve pain, and restore your oral health.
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

      {/* WHAT IS ROOT CANAL */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <img
          src={images.diagram}
          alt="Root canal treatment: infected pulp, cleaned canal and sealed tooth"
          className="h-80 w-full rounded-2xl bg-slate-100 object-cover shadow-md"
        />
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Is a Root Canal Treatment?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            A root canal treatment is a dental procedure used to treat infection or damage inside a tooth. It removes the infected pulp from inside the tooth, cleans and disinfects the canals, and seals them to prevent future infection, helping you keep your natural tooth.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            When Is a Root Canal Needed?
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

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid items-center gap-6 rounded-2xl bg-[#e4f5f2] p-6 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#0b3a52]">
              Benefits of Root Canal Treatment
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
          A simple and comfortable procedure, usually completed in 1–2 visits.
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
                alt="Before root canal treatment"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-44"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                Before
              </span>
            </div>
            <div className="relative">
              <img
                src={images.after}
                alt="After root canal treatment"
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
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Root Canal Treatment</h2>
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
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Have a Toothache or Dental Pain?</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a consultation today and find out if a root canal treatment is the right solution for you.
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