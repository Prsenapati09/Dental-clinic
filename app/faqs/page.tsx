"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  CalendarDays,
  Syringe,
  CreditCard,
  Heart,
  Headset,
  Phone,
} from "lucide-react";
import { FaTooth, FaWhatsapp } from "react-icons/fa";

/*
  Replace the URL below with your Unsplash image (or any banner image).
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
  // https://unsplash.com/s/photos/dental-clinic
*/
const images = {
  banner: "https://placehold.co/1400x400/7fc4dc/ffffff?text=FAQ+Banner",
};

const WA = "https://wa.me/919876543210";

type Section = {
  id: string;
  title: string;
  icon: React.ReactNode;
  faqs: { q: string; a: string }[];
};

const sections: Section[] = [
  {
    id: "general",
    title: "General Questions",
    icon: <FaTooth size={24} />,
    faqs: [
      {
        q: "What services does SmileCare Dental Clinic offer?",
        a: "We offer a wide range of dental services including dental implants, root canal treatment, teeth whitening, braces & aligners, teeth cleaning, tooth extraction, crowns & bridges, and pediatric dentistry.",
      },
      {
        q: "How do I book an appointment?",
        a: "Tap any Book Appointment button to message us on WhatsApp, or call the clinic during working hours and our team will confirm a slot for you.",
      },
      {
        q: "Do I need a consultation before starting a treatment?",
        a: "Yes. A short consultation lets the dentist examine your teeth, understand your concerns and recommend the most suitable treatment plan.",
      },
      {
        q: "Are your treatments safe and hygienic?",
        a: "Absolutely. We follow strict sterilization and infection-control protocols, and all instruments are properly sterilized before every patient.",
      },
      {
        q: "What are your clinic's working hours?",
        a: "We are open Monday to Saturday, 10:00 AM to 7:00 PM. The clinic is closed on Sundays.",
      },
      {
        q: "Do you treat children as well?",
        a: "Yes. We provide gentle, friendly pediatric dentistry for children of all ages.",
      },
    ],
  },
  {
    id: "appointments",
    title: "Appointments & Visits",
    icon: <CalendarDays size={24} />,
    faqs: [
      {
        q: "Can I reschedule or cancel my appointment?",
        a: "Yes. Please message or call us at least a day in advance and we will help you pick a new time.",
      },
      {
        q: "What should I bring to my first visit?",
        a: "Bring any previous dental records or X-rays you have, and a list of medicines you currently take.",
      },
      {
        q: "How long does a typical visit take?",
        a: "A check-up usually takes 20 to 30 minutes. Treatment visits vary depending on the procedure.",
      },
    ],
  },
  {
    id: "treatments",
    title: "Treatments & Procedures",
    icon: <Syringe size={24} />,
    faqs: [
      {
        q: "Is a root canal treatment painful?",
        a: "With modern anaesthesia and technique, most patients feel little to no pain during the procedure. Mild soreness afterwards is normal and settles within a few days.",
      },
      {
        q: "How long does a dental implant take?",
        a: "The implant is placed in a short procedure, but healing usually takes a few months before the final crown is fitted. Your dentist will give you a timeline after examination.",
      },
      {
        q: "How often should I get my teeth cleaned?",
        a: "For most people, a professional cleaning every six months keeps teeth and gums healthy.",
      },
      {
        q: "What is the difference between braces and aligners?",
        a: "Braces are fixed brackets and wires attached to your teeth, while aligners are clear, removable trays. The right option depends on your case and lifestyle.",
      },
      {
        q: "How long does teeth whitening last?",
        a: "Results typically last from several months to a couple of years, depending on your diet, habits and oral care.",
      },
    ],
  },
  {
    id: "cost",
    title: "Cost & Payment",
    icon: <CreditCard size={24} />,
    faqs: [
      {
        q: "How much will my treatment cost?",
        a: "The cost depends on the treatment and your individual needs. After your consultation, we will explain the plan and cost clearly before starting.",
      },
      {
        q: "Which payment methods do you accept?",
        a: "We accept cash, UPI and major cards. Please ask our team if you need any other option.",
      },
    ],
  },
  {
    id: "aftercare",
    title: "Aftercare & Recovery",
    icon: <Heart size={24} />,
    faqs: [
      {
        q: "What should I do after a tooth extraction?",
        a: "Avoid rinsing hard, hot food and drinks for the first day, and follow the instructions and medicines your dentist gives you.",
      },
      {
        q: "When should I call the clinic after a procedure?",
        a: "Contact us if you have severe pain, swelling, bleeding that does not stop, or fever after treatment.",
      },
    ],
  },
];

function FaqItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-slate-100 shadow-md transition ${
        open ? "bg-white" : "bg-white"
      }`}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between gap-4 px-5 py-3 text-left text-sm font-bold text-[#0b3a52] transition md:text-[15px] ${
          open ? "bg-[#d9f3ee]" : "hover:bg-slate-50"
        }`}
      >
        {q}
        <ChevronDown
          size={18}
          className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 py-4 text-sm leading-relaxed text-slate-700">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqPage() {
  // one open item per section; first General question open by default
  const [openMap, setOpenMap] = useState<Record<string, number | null>>({ general: 0 });
  const [activeCat, setActiveCat] = useState("general");

  const toggle = (sectionId: string, index: number) =>
    setOpenMap((prev) => ({ ...prev, [sectionId]: prev[sectionId] === index ? null : index }));

  const goTo = (id: string) => {
    setActiveCat(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="text-slate-800 bg-white">
      {/* PAGE BANNER */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#d3eef6] via-[#e3f4f8] to-[#8fcbe0]">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6zkhSydwHmgk9uNw6Da4Inp99agFSmwLvePnZU1AUkw&s=10"
          alt="Faqs Images"
          className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover mask-[linear-gradient(to_right,transparent,black_40%)] md:block"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-12">
          <nav className="flex items-center gap-2 text-sm text-slate-800">
            <Link href="/" className="hover:text-[#0b5d57]">Home</Link>
            <ChevronRight size={14} />
            <span>FAQs</span>
          </nav>
          <h1 className="mt-5 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-800">
            Find answers to common questions about our treatments, procedures, appointments, and dental care.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1fr_2.3fr]">
        {/* SIDEBAR */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-slate-100 bg-[#f1f8fb] p-5 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#0b3a52]">FAQ Categories</h2>
            <ul className="mt-5 space-y-1.5">
              {sections.map((s) => {
                const isActive = activeCat === s.id;
                return (
                  <li key={s.id}>
                    <button
                      onClick={() => goTo(s.id)}
                      className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition ${
                        isActive
                          ? "bg-[#d3f0ea] font-bold text-[#0b3a52]"
                          : "font-medium text-slate-800 hover:bg-white"
                      }`}
                    >
                      <span className="text-[#0b7a75]">{s.icon}</span>
                      {s.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#e4f5f2] p-6 shadow-sm">
            <Headset size={40} strokeWidth={1.8} className="text-[#0b7a75]" />
            <h3 className="mt-2 font-serif text-2xl font-bold text-[#0b3a52]">Still Have a Question?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Our team is here to help you. Contact us directly or book a consultation.
            </p>
            <a
              href={WA}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#0b7a75] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#095f5b]"
            >
              <FaWhatsapp size={18} /> Chat on WhatsApp
            </a>
            <a
              href="tel:+919876543210"
              className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#0b7a75] bg-white px-5 py-3 text-sm font-semibold text-[#0b3a52] transition hover:bg-[#f0faf9]"
            >
              <Phone size={16} className="text-[#0b7a75]" /> Call Now: +91 98765 43210
            </a>
          </div>
        </aside>

        {/* QUESTIONS */}
        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">{s.title}</h2>
              <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
              <div className="mt-5 space-y-3">
                {s.faqs.map((f, i) => (
                  <FaqItem
                    key={f.q}
                    q={f.q}
                    a={f.a}
                    open={openMap[s.id] === i}
                    onToggle={() => toggle(s.id, i)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}