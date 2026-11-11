
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Clock,
  MapPin,
  Phone,
  ChevronDown,
  Menu,
  X,
  Smile,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown:true},
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { label: "Teeth Whitening", href: "/services/teeth-whitening" },
  { label: "Dental Implants", href: "/services/dental-implants" },
  { label: "Tooth Extraction", href: "/services/tooth-extraction" },
  { label: "Root Canal Treatment", href: "/services/root-canal" },
  { label: "Braces & Aligners", href: "/services/braces-aligners" },
  { label: "Dental Crowns & Bridges", href: "/services/crowns-bridges" },
  { label: "Pediatric Dentistry", href: "/services/pediatric-dentistry" },
  { label: "Teeth Cleaning", href: "/services/teeth-cleaning" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar */}
      <div className="hidden bg-[#0b4a62] text-xs text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock size={14} /> Mon - Sat: 10:00 AM - 7:00 PM
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> MG Road, Bengaluru, India
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a href="tel:+919876543210" className="flex items-center gap-2">
              <Phone size={14} /> +91 98765 43210
            </a>

            <div className="flex items-center gap-3">
              <a href="#" aria-label="Instagram"><FaInstagram size={15} /></a>
              <a href="#" aria-label="Facebook"><FaFacebookF size={15} /></a>
              <a href="#" aria-label="YouTube"><FaYoutube size={15} /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-[#0b4a62]">
            <Smile size={40} strokeWidth={1.5} />
            <div className="leading-none">
              <p className="text-2xl font-bold">SmileCare</p>
              <p className="mt-1 text-[10px] tracking-[0.2em]">
                DENTAL CLINIC
              </p>
            </div>
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-9 text-sm font-medium text-slate-800 lg:flex">
            {links.map((l) => (
              <li key={l.label} className="relative">

                {l.dropdown ? (
                <div
                  className="relative flex items-center gap-1"
                  onMouseEnter={() => setServiceOpen(true)}
                  onMouseLeave={() => setServiceOpen(false)}
                >
                  {/* Services page navigation */}
                  <Link
                    href={l.href}
                    className={`flex items-center border-b-2 pb-1 transition ${
                      isActive(l.href)
                        ? "border-[#0b5d57] text-[#0b5d57]"
                        : "border-transparent hover:text-[#0b5d57]"
                    }`}
                  >
                    Services
                  </Link>

                  {/* Dropdown toggle */}
                  <button
                    type="button"
                    onClick={() => setServiceOpen(!serviceOpen)}
                    aria-label="Toggle services dropdown"
                    aria-expanded={serviceOpen}
                    className="pb-1"
                  >
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        serviceOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Services dropdown */}
                  {serviceOpen && (
                    <div className="absolute left-0 top-full z-50 w-64 pt-3">
                      <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={() => setServiceOpen(false)}
                            className={`block rounded-lg px-4 py-3 text-sm transition ${
                              isActive(service.href)
                                ? "bg-teal-50 font-semibold text-[#0b5d57]"
                                : "text-slate-700 hover:bg-teal-50 hover:text-[#0b5d57]"
                            }`}
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                ) : ( 

                  <Link
                    href={l.href}
                    className={`flex items-center border-b-2 pb-1 transition ${
                      isActive(l.href)
                        ? "border-[#0b5d57] text-[#0b5d57]"
                        : "border-transparent hover:text-[#0b5d57]"
                    }`}
                  >
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Appointment button */}
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-lg bg-[#0b5d57] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#094a45] lg:flex"
          >
            <FaWhatsapp size={16} />
            Book Appointment
          </Link>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <X size={26} color="black" />
            ) : (
              <Menu size={26} color="black" />
            )}
          </button>
        </div>

        {/* Mobile navigation */}
        {open && (
          <div className="border-t border-slate-100 bg-white px-6 pb-5 lg:hidden">
            <ul className="flex flex-col gap-4 py-4 text-sm font-medium">

              {links.map((l) => (
                <li key={l.label}>
                  {l.dropdown ? (
                    <div>
                      <button
                        onClick={() => setServiceOpen(!serviceOpen)}
                        className={`flex w-full items-center justify-between ${
                          isActive(l.href)
                            ? "font-semibold text-[#0b5d57]"
                            : "text-black"
                        }`}
                      >
                        Services
                        <ChevronDown
                          size={16}
                          className={`transition-transform ${
                            serviceOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {serviceOpen && (
                        <div className="mt-3 ml-3 flex flex-col gap-3 border-l-2 border-teal-100 pl-4">
                          {services.map((service) => (
                            <Link
                              key={service.href}
                              href={service.href}
                              onClick={() => {
                                setOpen(false);
                                setServiceOpen(false);
                              }}
                              className={`text-sm ${
                                isActive(service.href)
                                  ? "font-semibold text-[#0b5d57]"
                                  : "text-slate-600"
                              }`}
                            >
                              {service.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={`block ${
                        isActive(l.href)
                          ? "font-semibold text-[#0b5d57]"
                          : "text-black"
                      }`}
                    >
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#0b5d57] px-5 py-3 text-sm font-semibold text-white"
            >
              <FaWhatsapp size={18} />
              Book Appointment
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
