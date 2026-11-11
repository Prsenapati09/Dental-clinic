"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  Phone,
  CalendarDays,
  CalendarCheck,
  ShieldCheck,
  Leaf,
  Heart,
  Sparkles,
  Smile,
  Users,
  ListChecks,
  CircleCheck,
  ArrowRight,
} from "lucide-react";
import { FaWhatsapp, FaTooth } from "react-icons/fa";

const WA_NUMBER = "919876543210";
const WA = `https://wa.me/${WA_NUMBER}`;
const waText = (msg: string) => `${WA}?text=${encodeURIComponent(msg)}`;


const images = {
  // Banner
  banner:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&auto=format&fit=crop&q=85",

  // Braces & Aligners Diagram Section
  diagram:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=900&auto=format&fit=crop&q=85",

  // Treatment Options
  braces:
    "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=500&auto=format&fit=crop&q=85",

  aligners:
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=500&auto=format&fit=crop&q=85",

  // Before & After
  before:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=85",

  after:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&auto=format&fit=crop&q=85",

  // CTA
  cta:
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=85",
};
const highlights = [
  { icon: <FaTooth size={32} />, text: "Straighter\nTeeth" },
  { icon: <ShieldCheck size={34} strokeWidth={1.5} />, text: "Healthier\nBite" },
  { icon: <Smile size={34} strokeWidth={1.5} />, text: "Boosts\nConfidence" },
  { icon: <CalendarDays size={34} strokeWidth={1.5} />, text: "Long-Lasting\nResults" },
];

const needed = [
  "Crooked or misaligned teeth.",
  "Gaps between teeth.",
  "Overbite, underbite, or crossbite.",
  "Crowded teeth or bite alignment issues.",
];

const options = [
  {
    title: "Braces",
    text: "A proven and effective solution for all types of alignment issues.",
    img: images.braces,
    msg: "Hi, I'd like to know more about Braces.",
  },
  {
    title: "Aligners",
    text: "A clear, removable, and comfortable option for a discreet treatment.",
    img: images.aligners,
    msg: "Hi, I'd like to know more about Aligners.",
  },
];

const benefits = [
  { icon: <FaTooth size={28} />, text: "Improves\nTeeth Alignment" },
  { icon: <ShieldCheck size={30} strokeWidth={1.5} />, text: "Corrects\nBite Issues" },
  { icon: <Sparkles size={30} strokeWidth={1.5} />, text: "Enhances\nFacial Look" },
  { icon: <Heart size={30} strokeWidth={1.5} />, text: "Boosts\nSelf-Confidence" },
  { icon: <Leaf size={30} strokeWidth={1.5} />, text: "Supports\nLong-Term Oral Health" },
];

const steps = [
  {
    no: "01",
    icon: <Users size={34} strokeWidth={1.5} />,
    title: "Consultation & Assessment",
    text: "Clinical check-up, X-rays, and a customized treatment plan.",
  },
  {
    no: "02",
    icon: <ListChecks size={34} strokeWidth={1.5} />,
    title: "Choose Your Treatment",
    text: "Select braces or aligners based on your needs, lifestyle, and goals.",
  },
  {
    no: "03",
    icon: <CalendarCheck size={34} strokeWidth={1.5} />,
    title: "Treatment & Follow-up",
    text: "Regular check-ups to monitor progress and adjustments (if needed).",
  },
  {
    no: "04",
    icon: <FaTooth size={30} />,
    title: "Your New Smile",
    text: "Achieve a straighter, healthier, and more confident smile!",
  },
];

const faqs = [
  {
    q: "What is the difference between braces and aligners?",
    a: "Braces are fixed brackets and wires attached to your teeth, while aligners are clear, removable trays. The right option depends on your case, lifestyle and goals, and your dentist will help you choose.",
  },
  {
    q: "How long does the treatment take?",
    a: "It varies from case to case, from several months to a couple of years. Your dentist will give you an estimated timeline after examining your teeth.",
  },
  {
    q: "Are braces painful?",
    a: "Braces are not painful to wear, but you may feel mild soreness or pressure for a few days after they are fitted or adjusted. It usually settles quickly.",
  },
  {
    q: "Can adults get braces or aligners?",
    a: "Yes. Orthodontic treatment works for adults as well as teenagers, as long as your teeth and gums are healthy.",
  },
  {
    q: "How do I take care of my teeth during treatment?",
    a: "Brush after meals, floss daily using the tools your dentist recommends, avoid very hard or sticky foods with braces, and keep your regular check-ups.",
  },
];

export default function BracesAlignersPage() {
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
            <span>Braces &amp; Aligners</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">
            Braces &amp; Aligners
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            Straighten your teeth, improve your bite, and achieve a healthier, more confident smile.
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

      {/* WHAT ARE BRACES & ALIGNERS */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <img
          src={images.diagram}
          alt="Braces and aligners"
          className="h-72 w-full rounded-2xl bg-slate-100 object-cover shadow-md"
        />
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Are Braces &amp; Aligners?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Braces and aligners are orthodontic treatments that gradually move your teeth into the right position, improve your bite, and enhance the overall look and function of your smile.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            When Do You Need Orthodontic Treatment?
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

      {/* TREATMENT OPTIONS */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid items-center gap-6 rounded-2xl bg-[#e4f5f2] p-6 lg:grid-cols-[0.8fr_1.6fr_1.6fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#0b3a52]">Treatment Options</h2>
            <div className="mt-3 h-0.5 w-10 bg-[#0b7a75]" />
          </div>
          {options.map((o) => (
            <div key={o.title} className="flex items-center gap-4 lg:border-l lg:border-slate-300 lg:pl-6">
              <img
                src={o.img}
                alt={o.title}
                className="h-24 w-28 shrink-0 rounded-xl bg-slate-100 object-cover"
              />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0b3a52]">{o.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{o.text}</p>
                <a
                  href={waText(o.msg)}
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#0b7a75] bg-white px-4 py-1.5 text-xs font-semibold text-[#0b3a52] transition hover:bg-[#0b5d57] hover:text-white"
                >
                  Learn More <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">Benefits of Braces &amp; Aligners</h2>
        <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
        <div className="mt-4 grid gap-4 rounded-2xl bg-[#e8f5f4] px-6 py-4 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-[#0b7a75] lg:border-l lg:border-slate-300 lg:pl-4 lg:first:border-l-0 lg:first:pl-0"
            >
              {b.icon}
              <p className="whitespace-pre-line text-xs font-bold leading-snug text-[#0b3a52]">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">The Treatment Process</h2>
        <p className="mt-1 text-sm text-slate-700">
          A personalized and step-by-step journey to your perfect smile.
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
                alt="Before braces or aligners"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-44"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                Before
              </span>
            </div>
            <div className="relative">
              <img
                src={images.after}
                alt="After braces or aligners"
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
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Braces &amp; Aligners</h2>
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
        <div className="grid items-center gap-6 overflow-hidden rounded-2xl bg-linear-to-r from-[#0b5a7a] to-[#0b4a6f] text-white lg:grid-cols-[1fr_2.2fr_1fr]">
          <img
            src={images.cta}
            alt=""
            className="hidden h-full max-h-40 w-full object-cover mask-[linear-gradient(to_right,black_60%,transparent)] lg:block"
          />
          <div className="px-8 py-6 lg:px-0">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Start Your Smile Transformation Today</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a consultation with our orthodontic specialist and know the best treatment option for you.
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