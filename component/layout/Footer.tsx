import {
  Smile,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";

const quickLinks = ["Home", "About", "Services", "Gallery", "FAQs", "Contact"];
const services = [
  "Dental Implants",
  "Root Canal Treatment",
  "Teeth Whitening",
  "Braces & Aligners",
  "Teeth Cleaning",
];

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#0b3a52] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr_1.2fr]">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2">
            <Smile size={38} strokeWidth={1.5} />
            <div className="leading-none">
              <p className="text-2xl font-bold">SmileCare</p>
              <p className="mt-1 text-[10px] tracking-[0.2em]">DENTAL CLINIC</p>
            </div>
          </div>
          <p className="mt-4 max-w-55 text-xs leading-relaxed text-slate-300">
            Comprehensive and compassionate dental care for the whole family.
          </p>
          <div className="mt-4 flex gap-4">
            <a href="#" aria-label="Instagram"><FaInstagram size={18} /></a>
            <a href="#" aria-label="Facebook"><FaFacebookF size={18} /></a>
            <a href="#" aria-label="YouTube"><FaYoutube size={18} /></a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-4 text-sm font-semibold">Quick Links</h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {quickLinks.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-white">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-4 text-sm font-semibold">Our Services</h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {services.map((s) => (
              <li key={s}>
                <a href="#services" className="hover:text-white">{s}</a>
              </li>
            ))}
            <li>
              <a href="#services" className="flex items-center gap-1 font-medium text-white">
                View All Services <ArrowRight size={12} />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 text-sm font-semibold">Contact Us</h4>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-center gap-2"><Phone size={14} /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><FaWhatsapp size={14} /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><Mail size={14} /> info@smilecare.in</li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              MG Road, Bengaluru - 560001, Karnataka, India
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="mb-4 text-sm font-semibold">Clinic Hours</h4>
          <div className="flex items-start gap-2 text-xs text-slate-300">
            <CalendarDays size={14} className="mt-0.5" />
            <div>
              <p>Mon - Sat: 10:00 AM - 7:00 PM</p>
              <p className="mt-1">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-slate-300 sm:flex-row">
          <p>© 2025 SmileCare Dental Clinic. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-white">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>

      {/* Floating call button */}
      <a
        href="tel:+919876543210"
        aria-label="Call us"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:bg-green-600"
      >
        <Phone size={24} />
      </a>
    </footer>
  );
}