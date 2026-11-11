"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ChevronDown,
  User,
  Phone,
  Mail,
  CalendarDays,
  PenLine,
  Send,
  MapPin,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";
import { FaWhatsapp, FaTooth } from "react-icons/fa";

/* Clinic WhatsApp number: country code + number, digits only (no + or spaces) */
const WHATSAPP_NUMBER = "919861573263";

/*
  Replace the URLs below with your Unsplash images.
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
*/

const subjects = [
  "Book an Appointment",
  "Dental Implants",
  "Root Canal Treatment",
  "Teeth Whitening",
  "Braces & Aligners",
  "Teeth Cleaning",
  "Tooth Extraction",
  "Crowns & Bridges",
  "Pediatric Dentistry",
  "General Enquiry",
];

const info = [
  { icon: <Phone size={24} />, title: "Phone", lines: ["+91 98765 43210"] },
  { icon: <FaWhatsapp size={24} />, title: "WhatsApp", lines: ["+91 98765 43210"] },
  { icon: <Mail size={24} />, title: "Email", lines: ["info@smilecare.in"] },
  { icon: <MapPin size={24} />, title: "Address", lines: ["MG Road, Bengaluru – 560001,", "Karnataka, India"] },
  { icon: <Clock size={24} />, title: "Clinic Hours", lines: ["Mon – Sat: 10:00 AM – 7:00 PM", "Sunday: Closed"] },
];

const highlights = [
  { icon: <CalendarDays size={40} strokeWidth={1.5} />, text: "Book\nAppointment Online" },
  { icon: <FaTooth size={38} />, text: "Expert\nDental Care" },
  { icon: <ShieldCheck size={40} strokeWidth={1.5} />, text: "Safe &\nHygienic Clinic" },
  { icon: <Users size={40} strokeWidth={1.5} />, text: "Friendly &\nCaring Team" },
];

type Form = { name: string; phone: string; email: string; subject: string; message: string };
const empty: Form = { name: "", phone: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});

  const set = (key: keyof Form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!/^\+?[0-9\s-]{10,15}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email";
    if (!form.subject) e.subject = "Please select a subject";
    if (!form.message.trim()) e.message = "Please write your message";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const text = [
      "*New enquiry from SmileCare website*",
      "",
      `*Name:* ${form.name.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      `*Email:* ${form.email.trim() || "Not provided"}`,
      `*Subject:* ${form.subject}`,
      `*Message:* ${form.message.trim()}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setForm(empty);
  };

  const inputBase =
    "w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-500 focus:border-[#0b7a75] focus:ring-2 focus:ring-[#0b7a75]/20";

  return (
    <main className="text-slate-800 bg-white">
      {/* PAGE BANNER */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#d3eef6] via-[#e3f4f8] to-white">
        <img
          src="https://t4.ftcdn.net/jpg/07/76/42/13/360_F_776421379_SI3pB0jpC1PmT5goSGvZzwK5L1afMlZV.jpg"
          alt="Conatct image"
          className="absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover mask-[linear-gradient(to_right,transparent,black_40%)] md:block"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-12">
          <nav className="flex items-center gap-2 text-sm text-slate-800">
            <Link href="/" className="hover:text-[#0b5d57]">Home</Link>
            <ChevronRight size={14} />
            <span>Contact</span>
          </nav>
          <h1 className="mt-5 font-serif text-4xl font-bold text-[#0b2f4a] md:text-5xl">Contact Us</h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-800">
            Have a question, need a consultation, or want to book an appointment? We&apos;re here to help you with your dental care.
          </p>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1fr_1.5fr]">
        {/* FORM */}
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">Get in Touch</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-5 space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-md"
          >
            {/* Name */}
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-[#0b3a52]">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Enter your name"
                  className={`${inputBase} ${errors.name ? "border-red-400" : "border-slate-300"}`}
                />
              </div>
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-[#0b3a52]">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="Enter your phone number"
                  className={`${inputBase} ${errors.phone ? "border-red-400" : "border-slate-300"}`}
                />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-[#0b3a52]">
                Email Address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="Enter your email (optional)"
                  className={`${inputBase} ${errors.email ? "border-red-400" : "border-slate-300"}`}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-bold text-[#0b3a52]">
                Subject <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <CalendarDays size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                <select
                  id="subject"
                  value={form.subject}
                  onChange={(e) => set("subject", e.target.value)}
                  className={`${inputBase} appearance-none pr-10 ${
                    form.subject ? "" : "text-slate-500"
                  } ${errors.subject ? "border-red-400" : "border-slate-300"}`}
                >
                  <option value="">Select a subject</option>
                  {subjects.map((s) => (
                    <option key={s} value={s} className="text-slate-800">
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
              </div>
              {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-[#0b3a52]">
                Your Message <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <PenLine size={18} className="absolute left-4 top-4 text-slate-600" />
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  placeholder="Write your message here..."
                  className={`${inputBase} resize-none ${errors.message ? "border-red-400" : "border-slate-300"}`}
                />
              </div>
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0b7a75] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#095f5b]"
            >
              <Send size={18} /> Send Message
            </button>
            <p className="text-center text-xs text-slate-500">
              Your message opens in WhatsApp so you can send it to our clinic.
            </p>
          </form>
        </div>

        {/* INFO + MAP */}
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#0b3a52]">Contact Information</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />

          <div className="mt-5 grid gap-4 md:grid-cols-[1.5fr_1fr]">
            <ul className="space-y-2.5">
              {info.map((i) => (
                <li key={i.title} className="flex items-center gap-4 rounded-xl bg-[#e8f5f4] px-4 py-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d3f0ea] text-[#0b7a75]">
                    {i.icon}
                  </span>
                  <div className="text-sm text-slate-800">
                    <p className="font-bold text-[#0b3a52]">{i.title}</p>
                    {i.lines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
            <img
              src="https://skydecengineers.com/wp-content/uploads/2023/08/Dental-Clinic-Reception-Design-Ideas-1200x975.jpg"
              alt="SmileCare reception"
              className="h-64 w-full rounded-2xl bg-slate-100 object-cover shadow-md md:h-full"
            />
          </div>

          <h2 className="mt-10 font-serif text-3xl font-bold text-[#0b3a52]">Find Us on Map</h2>
          <div className="mt-2 h-0.5 w-10 bg-[#0b7a75]" />
          <div className="mt-5 overflow-hidden rounded-2xl shadow-md">
            <iframe
              title="SmileCare Dental Clinic location"
              src="https://www.google.com/maps?q=MG+Road,+Bengaluru+560001&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* HIGHLIGHT STRIP */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid gap-6 rounded-2xl bg-[#e8f5f4] px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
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
    </main>
  );
}