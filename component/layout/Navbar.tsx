"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Clock, MapPin, Menu, Phone, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Doctors", href: "/#doctors" },
  { label: "Testimonials", href: "/#testimonials" },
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="site-info-bar hidden md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock size={14} aria-hidden="true" />
              Mon - Sat: 10:00 AM - 7:00 PM
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={14} aria-hidden="true" />
              MG Road, Bengaluru, India
            </span>
          </div>
          <a href="tel:+919876543210" className="flex items-center gap-2">
            <Phone size={14} aria-hidden="true" />
            +91 98765 43210
          </a>
        </div>
      </div>

      <nav aria-label="Main navigation" className="site-nav">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6">
          <Link href="/" className="site-brand" onClick={closeMenu}>
            <Image
              src="/smilecare-mark.svg"
              alt=""
              width={46}
              height={46}
              priority
              className="site-brand-mark"
            />
            <span className="site-brand-copy">
              <span className="site-brand-name">SmileCare</span>
              <span className="site-brand-caption">DENTAL CLINIC</span>
            </span>
          </Link>

          <ul className="site-nav-links hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <li key={link.label} className="relative">
                {link.dropdown ? (
                  <>
                    <div className="flex items-center gap-1">
                      <Link
                        href={link.href}
                        className={`site-nav-link ${isActive(link.href) ? "is-active" : ""}`}
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle services menu"
                        aria-expanded={servicesOpen}
                        onClick={() => setServicesOpen((open) => !open)}
                        className="site-dropdown-toggle"
                      >
                        <ChevronDown
                          size={15}
                          className={servicesOpen ? "rotate-180" : ""}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {servicesOpen && (
                      <ul className="site-service-menu">
                        {services.map((service) => (
                          <li key={service.href}>
                            <Link
                              href={service.href}
                              onClick={() => setServicesOpen(false)}
                              className={isActive(service.href) ? "is-active" : ""}
                            >
                              {service.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className={`site-nav-link ${isActive(link.href) ? "is-active" : ""}`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <Link href="/contact" className="site-appointment hidden lg:inline-flex">
            Book Appointment
          </Link>

          <button
            type="button"
            className="site-menu-toggle lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-navigation" className="site-mobile-nav lg:hidden">
            <ul>
              {links.map((link) => (
                <li key={link.label}>
                  {link.dropdown ? (
                    <>
                      <div className="flex items-center justify-between">
                        <Link
                          href={link.href}
                          onClick={closeMenu}
                          className={`site-mobile-link ${isActive(link.href) ? "is-active" : ""}`}
                        >
                          {link.label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle services menu"
                          aria-expanded={servicesOpen}
                          onClick={() => setServicesOpen((open) => !open)}
                          className="site-dropdown-toggle"
                        >
                          <ChevronDown
                            size={17}
                            className={servicesOpen ? "rotate-180" : ""}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      {servicesOpen && (
                        <ul className="site-mobile-services">
                          {services.map((service) => (
                            <li key={service.href}>
                              <Link href={service.href} onClick={closeMenu}>
                                {service.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`site-mobile-link ${isActive(link.href) ? "is-active" : ""}`}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/contact" onClick={closeMenu} className="site-appointment w-full">
              Book Appointment
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
