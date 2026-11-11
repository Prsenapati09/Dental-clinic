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
  Heart,
  Sparkles,
  Timer,
  Smile,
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
  // Banner - Professional teeth whitening procedure
  banner:
    "https://images.unsplash.com/photo-1684607633080-df59e6874367?w=1200&auto=format&fit=crop&q=85",

  // Diagram - Dental clinic / cosmetic dentistry
  diagram:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=900&auto=format&fit=crop&q=85",

  // Before - Close-up dental image
  before:
    "https://images.unsplash.com/photo-1656514894252-fb336a3ad6a6?w=600&auto=format&fit=crop&q=85",

  // After - Close-up of white teeth
  after:
    "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=600&auto=format&fit=crop&q=85",

  // CTA - Dental treatment setting
  cta:
    "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?w=600&auto=format&fit=crop&q=85",
};

const highlights = [
  { icon: <FaTooth size={32} />, text: "Brighter,\nWhiter Smile" },
  { icon: <ShieldCheck size={34} strokeWidth={1.5} />, text: "Safe &\nDentist-Supervised" },
  { icon: <Timer size={34} strokeWidth={1.5} />, text: "Quick &\nEffective Results" },
  { icon: <Leaf size={34} strokeWidth={1.5} />, text: "Non-Invasive\nand Comfortable" },
];

const choose = [
  "If your teeth look yellow or dull.",
  "If you have stains from tea, coffee, tobacco, or food.",
  "If you want a brighter smile for a special occasion.",
  "If you have generally healthy teeth and gums.",
];

const benefits = [
  { icon: <Sparkles size={32} strokeWidth={1.5} />, text: "Instantly\nBrighter Smile" },
  { icon: <FaTooth size={30} />, text: "Removes\nStubborn Stains" },
  { icon: <Heart size={32} strokeWidth={1.5} />, text: "Boosts\nConfidence" },
  { icon: <CalendarDays size={32} strokeWidth={1.5} />, text: "Quick\nProcedure" },
  { icon: <ShieldCheck size={32} strokeWidth={1.5} />, text: "Safe &\nMinimally Invasive" },
];

const steps = [
  {
    no: "01",
    icon: <ClipboardList size={34} strokeWidth={1.5} />,
    title: "Consultation & Assessment",
    text: "We check your oral health and discuss your whitening goal.",
  },
  {
    no: "02",
    icon: <FaTooth size={30} />,
    title: "Teeth Cleaning",
    text: "A professional cleaning removes plaque and surface stains for better results.",
  },
  {
    no: "03",
    icon: <Sparkles size={34} strokeWidth={1.5} />,
    title: "Whitening Treatment",
    text: "A safe, dentist-approved whitening agent is applied to lighten your teeth.",
  },
  {
    no: "04",
    icon: <Smile size={34} strokeWidth={1.5} />,
    title: "Result & Aftercare",
    text: "Enjoy a visibly whiter smile with guidance on maintaining the results.",
  },
];

const faqs = [
  {
    q: "Is teeth whitening safe?",
    a: "Yes, when it is done or supervised by a dentist. Your dentist checks your teeth and gums first to make sure whitening is suitable for you.",
  },
  {
    q: "How long do the results last?",
    a: "Results usually last from several months to a couple of years, depending on your diet, habits such as smoking, and how well you look after your teeth.",
  },
  {
    q: "Will it make my teeth sensitive?",
    a: "Some people feel temporary sensitivity during or after whitening. It usually settles within a few days, and your dentist can suggest ways to reduce it.",
  },
  {
    q: "How white will my teeth get?",
    a: "It depends on your starting shade and the cause of the staining. Your dentist can tell you what to realistically expect after examining your teeth.",
  },
  {
    q: "Can I whiten my teeth if I have fillings or crowns?",
    a: "Whitening agents do not change the colour of fillings, crowns or other restorations, so they may look different from your whitened teeth. Your dentist will advise you on the best approach.",
  },
];

export default function TeethWhiteningPage() {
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
            <span>Teeth Whitening</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">Teeth Whitening</h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            Brighten your smile and remove stubborn stains with safe, professional teeth whitening treatment.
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

      {/* WHAT IS TEETH WHITENING */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <img
          src={images.diagram}
          alt="Teeth whitening: before and after"
          className="h-80 w-full rounded-2xl bg-slate-100 object-cover shadow-md"
        />
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Is Teeth Whitening?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Teeth whitening is a professional dental treatment that safely removes stains and discoloration from your teeth, making them visibly whiter and brighter. It helps restore the natural beauty of your smile with quick and noticeable results.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            When Can You Choose Teeth Whitening?
          </h3>
          <ul className="mt-4 space-y-2.5">
            {choose.map((r) => (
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
        <div className="grid items-center gap-6 rounded-2xl bg-[#e4f5f2] p-6 lg:grid-cols-[1.3fr_repeat(5,1fr)]">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#0b3a52]">
              Benefits of Teeth Whitening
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
          A simple, safe, and comfortable procedure with visible results.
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
            Before &amp; After <span className="text-xl">(Actual Result)</span>
          </h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="relative mt-5 grid grid-cols-2 gap-3">
            <div className="relative">
              <img
                src={images.before}
                alt="Before teeth whitening"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-44"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                Before
              </span>
            </div>
            <div className="relative">
              <img
                src={images.after}
                alt="After teeth whitening"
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
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Teeth Whitening</h2>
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
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Ready for a Brighter Smile?</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a consultation with our dentist and discover the best teeth whitening option for you.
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