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
  Sparkles,
  Search,
  Wrench,
  Crown,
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
  // Banner - Dental clinic / dentist consultation
  banner:
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200&auto=format&fit=crop&q=85",

  // Diagram - Individual dental crown
  diagramCrown:
    "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=85",

  // Diagram - Dental bridge restoration
  diagramBridge:
    "https://images.unsplash.com/photo-1525893277997-207c04d47d65?w=600&auto=format&fit=crop&q=85",

  // Treatment Type - Dental Crown
  typeCrown:
    "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&auto=format&fit=crop&q=85",

  // Treatment Type - Dental Bridge
  typeBridge:
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&auto=format&fit=crop&q=85",

  // Before - Damaged / missing tooth
  before:
    "https://images.unsplash.com/photo-1679741919483-acf704e00495?w=600&auto=format&fit=crop&q=85",

  // After - Restored smile
  after:
    "https://images.unsplash.com/photo-1758710199830-a679965cdbf4?w=600&auto=format&fit=crop&q=85",

  // CTA - Dental restoration consultation
  cta:
    "https://images.unsplash.com/photo-1777445826358-f95518f49b44?w=600&auto=format&fit=crop&q=85",
};



const highlights = [
  { icon: <FaTooth size={30} />, text: "Restores\nTooth Function" },
  { icon: <ShieldCheck size={32} strokeWidth={1.5} />, text: "Strengthens\nWeak Teeth" },
  { icon: <Sparkles size={32} strokeWidth={1.5} />, text: "Natural-Looking\nAppearance" },
  { icon: <CalendarDays size={32} strokeWidth={1.5} />, text: "Long-Lasting\n& Durable" },
  { icon: <Leaf size={32} strokeWidth={1.5} />, text: "Improves\nOral Health" },
];

const needed = [
  "A tooth that is broken, worn down, or severely decayed.",
  "To protect a weak tooth after a root canal treatment.",
  "To replace one or more missing teeth.",
  "To restore your bite, chewing ability, and smile appearance.",
];

const types = [
  {
    title: "Dental Crown",
    text: "A custom-made cap that covers a damaged or weakened tooth to restore its strength, shape, and look.",
    img: images.typeCrown,
  },
  {
    title: "Dental Bridge",
    text: "A fixed replacement for one or more missing teeth, which is anchored to the neighboring teeth (or implants).",
    img: images.typeBridge,
  },
];

const benefits = [
  { icon: <FaTooth size={28} />, text: "Restores\nChewing Ability" },
  { icon: <ShieldCheck size={30} strokeWidth={1.5} />, text: "Protects\nWeak Teeth" },
  { icon: <Sparkles size={30} strokeWidth={1.5} />, text: "Improves\nAppearance" },
  { icon: <FaTooth size={28} />, text: "Maintains\nTeeth Alignment" },
  { icon: <CalendarDays size={30} strokeWidth={1.5} />, text: "Long-Lasting\nDurability" },
  { icon: <Leaf size={30} strokeWidth={1.5} />, text: "Helps Prevent\nFurther Dental Issues" },
];

const steps = [
  {
    no: "01",
    icon: <Search size={34} strokeWidth={1.5} />,
    title: "Consultation & Planning",
    text: "We examine your teeth, take X-rays (if needed), and plan the right treatment for you.",
  },
  {
    no: "02",
    icon: <Wrench size={34} strokeWidth={1.5} />,
    title: "Tooth Preparation",
    text: "The affected tooth is shaped to make space for the crown, or support for a bridge.",
  },
  {
    no: "03",
    icon: <Crown size={34} strokeWidth={1.5} />,
    title: "Custom Restoration",
    text: "A precise, custom-made crown or bridge is created in a dental lab for a natural fit.",
  },
  {
    no: "04",
    icon: <CircleCheck size={34} strokeWidth={1.5} />,
    title: "Final Placement",
    text: "The crown or bridge is carefully fitted, adjusted, and permanently placed.",
  },
];

const faqs = [
  {
    q: "How long do crowns and bridges last?",
    a: "With good oral hygiene and regular check-ups, crowns and bridges commonly last many years, often a decade or more. How long they last depends on the material and how well you care for them.",
  },
  {
    q: "Are crowns and bridges painful?",
    a: "The procedure is done under local anaesthesia, so you should not feel pain during it. Mild sensitivity or soreness afterwards is normal and usually settles in a few days.",
  },
  {
    q: "What materials are used for crowns and bridges?",
    a: "They can be made from ceramic or porcelain, metal, or a combination. Your dentist will recommend the best material for the tooth's position, strength needs and appearance.",
  },
  {
    q: "How do I take care of my crown or bridge?",
    a: "Brush twice a day, floss daily (using a floss threader under a bridge), avoid biting very hard objects, and keep your regular dental check-ups.",
  },
  {
    q: "What is the difference between a crown, bridge, and implant?",
    a: "A crown covers a damaged tooth, a bridge replaces missing teeth by using neighbouring teeth for support, and an implant replaces the tooth root with a titanium post. Your dentist can advise which suits your case.",
  },
];

export default function CrownsBridgesPage() {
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
            <span>Crowns &amp; Bridges</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">
            Crowns &amp; Bridges
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            Restore damaged, weakened, or missing teeth with durable and natural-looking dental crowns and bridges for a stronger, healthier smile.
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

      {/* WHAT ARE CROWNS & BRIDGES */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        <div className="relative grid h-72 grid-cols-2 overflow-hidden rounded-2xl bg-slate-100 shadow-md">
          <img src={images.diagramCrown} alt="Dental crown" className="h-full w-full object-cover" />
          <img src={images.diagramBridge} alt="Dental bridge" className="h-full w-full object-cover" />
          <span className="absolute left-4 top-5 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-[#0b3a52] shadow">
            Dental Crown
          </span>
          <span className="absolute left-[55%] top-5 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-[#0b3a52] shadow">
            Dental Bridge
          </span>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">What Are Crowns &amp; Bridges?</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            Crowns and bridges are fixed dental restorations used to restore damaged, weakened, or missing teeth. A crown covers and protects a damaged tooth, while a bridge replaces one or more missing teeth by using the nearby teeth for support.
          </p>
          <h3 className="mt-6 border-l-2 border-[#0b3a52] pl-3 font-serif text-xl font-bold text-[#0b3a52]">
            When Do You Need Crowns or Bridges?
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
        <div className="grid items-center gap-6 rounded-2xl bg-[#e4f5f2] p-6 lg:grid-cols-[0.8fr_1.6fr_1.6fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#0b3a52]">Types: Crown vs Bridge</h2>
            <div className="mt-3 h-0.5 w-10 bg-[#0b7a75]" />
          </div>
          {types.map((t) => (
            <div key={t.title} className="flex items-center gap-4 lg:border-l lg:border-slate-300 lg:pl-6">
              <img
                src={t.img}
                alt={t.title}
                className="h-24 w-28 shrink-0 rounded-xl bg-slate-100 object-cover"
              />
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0b3a52]">{t.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">Benefits of Crowns &amp; Bridges</h2>
        <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
        <div className="mt-4 grid gap-4 rounded-2xl bg-[#e8f5f4] px-6 py-5 sm:grid-cols-2 lg:grid-cols-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 text-center text-[#0b7a75] lg:border-l lg:border-slate-300 lg:first:border-l-0"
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
          A simple and well-planned procedure, usually completed in 2–3 visits.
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
            Before &amp; After <span className="text-xl">(Crown Example)</span>
          </h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="relative mt-5 grid grid-cols-2 gap-3">
            <div className="relative">
              <img
                src={images.before}
                alt="Before crown"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-48"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold shadow">
                Before
              </span>
            </div>
            <div className="relative">
              <img
                src={images.after}
                alt="After crown"
                className="h-36 w-full rounded-xl bg-slate-100 object-cover md:h-48"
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
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">FAQs – Crowns &amp; Bridges</h2>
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
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Restore Your Smile Today</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book a consultation with our dental expert and find out if crowns or bridges are right for you.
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