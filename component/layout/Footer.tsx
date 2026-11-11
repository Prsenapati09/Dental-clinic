import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "Dental Implants", href: "/services/dental-implants" },
  { label: "Root Canal Treatment", href: "/services/root-canal" },
  { label: "Teeth Whitening", href: "/services/teeth-whitening" },
  { label: "Braces & Aligners", href: "/services/braces-aligners" },
  { label: "Teeth Cleaning", href: "/services/teeth-cleaning" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1.15fr_1.2fr]">
        <div>
          <Link href="/" className="site-brand site-footer-brand">
            <Image src="/smilecare-mark.svg" alt="" width={46} height={46} />
            <span className="site-brand-copy">
              <span className="site-brand-name">SmileCare</span>
              <span className="site-brand-caption">DENTAL CLINIC</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">
            Comprehensive and compassionate dental care for the whole family.
          </p>
        </div>

        <div>
          <h2 className="site-footer-heading">Explore</h2>
          <ul className="site-footer-list">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="site-footer-heading">Our Services</h2>
          <ul className="site-footer-list">
            {services.map((service) => (
              <li key={service.href}>
                <Link href={service.href}>{service.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="site-footer-all">
                View all services <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        <div id="contact">
          <h2 className="site-footer-heading">Get in touch</h2>
          <ul className="site-footer-contact">
            <li>
              <Phone size={16} aria-hidden="true" />
              <a href="tel:+919876543210">+91 98765 43210</a>
            </li>
            <li>
              <FaWhatsapp size={16} aria-hidden="true" />
              <a href="https://wa.me/919876543210">WhatsApp us</a>
            </li>
            <li>
              <Mail size={16} aria-hidden="true" />
              <a href="mailto:info@smilecare.in">info@smilecare.in</a>
            </li>
            <li>
              <MapPin size={16} aria-hidden="true" />
              <span>MG Road, Bengaluru - 560001, Karnataka, India</span>
            </li>
            <li>
              <CalendarDays size={16} aria-hidden="true" />
              <span>Mon - Sat: 10:00 AM - 7:00 PM · Sunday: Closed</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SmileCare Dental Clinic. All rights reserved.</p>
          <Link href="/contact" className="site-footer-contact-link">
            Questions? Contact the clinic <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <a href="tel:+919876543210" aria-label="Call SmileCare Dental Clinic" className="site-call-fab">
        <Phone size={21} aria-hidden="true" />
      </a>
    </footer>
  );
}
