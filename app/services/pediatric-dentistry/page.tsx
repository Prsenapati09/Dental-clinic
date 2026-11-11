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
  Users,
  Leaf,
  Smile,
  Heart,
  Search,
  Armchair,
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
  // Banner - Pediatric dental care
  banner:
    "https://images.unsplash.com/photo-1652149590102-6480bd4208ad?w=1200&auto=format&fit=crop&q=85",

  // Main - Child-friendly dental clinic
  main:
    "https://images.unsplash.com/photo-1565090568947-7293970ba471?w=900&auto=format&fit=crop&q=85",

  // Experience - Child and healthcare setting
  experience:
    "https://images.unsplash.com/photo-1681939282741-9ace0a227977?w=800&auto=format&fit=crop&q=85",

  // CTA - Pediatric oral health
  cta:
    "https://images.unsplash.com/photo-1593183230686-69876b0cb240?w=600&auto=format&fit=crop&q=85",
};

const highlights = [
  { icon: <FaTooth size={30} />, text: "Child-Friendly\nEnvironment" },
  { icon: <ShieldCheck size={32} strokeWidth={1.5} />, text: "Gentle &\nPainless Care" },
  { icon: <Users size={32} strokeWidth={1.5} />, text: "Specialized\nKid's Dentist" },
  { icon: <Leaf size={32} strokeWidth={1.5} />, text: "Focuses on\nPrevention" },
  { icon: <CalendarDays size={32} strokeWidth={1.5} />, text: "Builds Lifelong\nOral Health" },
];

const important = [
  "Helps prevent cavities and other dental problems early.",
  "Monitors proper growth and alignment of teeth and jaws.",
  "Creates a positive and fear-free dental experience.",
  "Builds good oral hygiene habits for life.",
];

const benefits = [
  { icon: <FaTooth size={28} />, text: "Prevents\nTooth Decay" },
  { icon: <ShieldCheck size={30} strokeWidth={1.5} />, text: "Detects\nIssues Early" },
  { icon: <Smile size={30} strokeWidth={1.5} />, text: "Reduces\nDental Anxiety" },
  { icon: <Leaf size={30} strokeWidth={1.5} />, text: "Supports\nHealthy Growth" },
  { icon: <Heart size={30} strokeWidth={1.5} />, text: "Builds\nLifelong Habits" },
];

const services = [
  { icon: <FaTooth size={30} />, title: "Preventive Care", sub: "(Cleaning & Check-ups)" },
  { icon: <ShieldCheck size={32} strokeWidth={1.5} />, title: "Cavity Treatment", sub: "(Fillings)" },
  { icon: <FaTooth size={30} />, title: "Fluoride Application", sub: "(Strengthens Teeth)" },
  { icon: <FaTooth size={30} />, title: "Dental Sealants", sub: "(Extra Cavity Protection)" },
  { icon: <Smile size={32} strokeWidth={1.5} />, title: "Early Orthodontic Evaluation", sub: "(Teeth Alignment)" },
  { icon: <FaTooth size={30} />, title: "Habit Counseling", sub: "(Thumb Sucking, Teeth Grinding, etc.)" },
];

const steps = [
  {
    no: "01",
    icon: <CalendarCheck size={34} strokeWidth={1.5} />,
    title: "Friendly Consultation",
    text: "Understand your child's dental needs and make them feel comfortable.",
  },
  {
    no: "02",
    icon: <Search size={34} strokeWidth={1.5} />,
    title: "Gentle Examination",
    text: "A thorough yet gentle check-up using child-safe methods.",
  },
  {
    no: "03",
    icon: <Armchair size={34} strokeWidth={1.5} />,
    title: "Required Treatment",
    text: "Cavity care, cleaning, sealants, or other treatments as needed with a caring approach.",
  },
  {
    no: "04",
    icon: <Heart size={34} strokeWidth={1.5} />,
    title: "Ongoing Care",
    text: "Guidance on diet, brushing, and regular check-ups for long-term oral health.",
  },
];

const experience = [
  "Warm and friendly staff",
  "Kid-friendly clinic space",
  "Gentle and painless care",
  "Personalized dental guidance",
  "A fun and stress-free visit",
];

const faqs = [
  {
    q: "At what age should my child first visit the dentist?",
    a: "A common recommendation is by the time the first tooth appears or around the first birthday. An early visit helps your child get comfortable and lets the dentist catch problems early.",
  },
  {
    q: "Are dental treatments for children painful?",
    a: "We use gentle techniques and, where needed, local anaesthesia so children stay comfortable. Our team explains each step in a friendly, child-appropriate way.",
  },
  {
    q: "How often should my child have a dental check-up?",
    a: "Usually every six months. Your dentist may suggest more frequent visits if your child is prone to cavities.",
  },
  {
    q: "What can I do to prevent cavities in my child's teeth?",
    a: "Help your child brush twice a day with a suitable amount of fluoride toothpaste, limit sugary snacks and drinks, and keep up regular check-ups. Sealants and fluoride treatment can add extra protection.",
  },
  {
    q: "Do you treat children with dental anxiety?",
    a: "Yes. We take extra time, explain things simply and go at your child's pace to build trust and make the visit stress-free.",
  },
];

export default function PediatricDentistryPage() {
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
            <span>Pediatric Dentistry</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">Pediatric Dentistry</h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            Gentle, friendly, and specialized dental care for children to build a lifetime of healthy smiles.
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
        <div className="grid gap-5 rounded-2xl bg-[#e8f5f4] px-6 py-5 sm:grid-cols-2 lg:grid-cols-5">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="flex items-center justify-center gap-3 text-[#0b7a75] lg:border-l lg:border-slate-300 lg:first:border-l-0"
            >
              {h.icon}
              <p className="whitespace-pre-line text-xs font-bold leading-snug text-[#0b3a52]">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT IS PEDIATRIC DENTISTRY */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <img
          src={images.main}
          alt="Kid-friendly dental clinic"
          className="h-72 w-full rounded-2xl bg-slate-100 object-cover shadow-md"
        />
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Is Pediatric Dentistry?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Pediatric dentistry is a branch of dentistry that focuses on the oral health of children, from infancy through the teenage years. It includes preventive care, early treatment, and guidance to ensure strong, healthy teeth and proper oral development.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            Why Is It Important for Children?
          </h3>
          <ul className="mt-4 space-y-2.5">
            {important.map((r) => (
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
              Benefits of Pediatric Dentistry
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

      {/* OUR PEDIATRIC SERVICES */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">Our Pediatric Dental Services</h2>
        <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex flex-col items-center rounded-xl border border-slate-100 bg-[#f1f8fa] px-3 py-4 text-center text-[#0b7a75] shadow-sm"
            >
              {s.icon}
              <h3 className="mt-2 text-xs font-bold leading-snug text-[#0b3a52]">{s.title}</h3>
              <p className="mt-1 text-[11px] leading-snug text-slate-600">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="mx-auto max-w-7xl px-6 pb-10">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">The Treatment Process</h2>
        <p className="mt-1 text-sm text-slate-700">
          A child-friendly and comfortable approach for a stress-free dental visit.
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

      {/* POSITIVE EXPERIENCE + FAQ */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-10 lg:grid-cols-[1.15fr_1fr] lg:divide-x lg:divide-slate-200">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">
            A Positive Dental Experience for Your Child
          </h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="mt-5 grid items-center gap-5 sm:grid-cols-[1.4fr_1fr]">
            <img
              src={images.experience}
              alt="Happy child at the dentist"
              className="h-48 w-full rounded-xl bg-slate-100 object-cover shadow-md md:h-56"
            />
            <ul className="space-y-3">
              {experience.map((e) => (
                <li key={e} className="flex items-center gap-3 text-xs text-slate-800">
                  <CircleCheck size={20} className="shrink-0 text-[#0b7a75]" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:pl-10">
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Pediatric Dentistry</h2>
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
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Give Your Child a Healthy, Happy Smile</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a pediatric dental consultation today and set the foundation for lifelong oral health.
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