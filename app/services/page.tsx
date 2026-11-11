import Link from "next/link";
import type { ComponentType } from "react";
import { Sparkles, Smile, Droplets, Crown, Baby, ArrowRight, ChevronRight } from "lucide-react";
import { FaTooth, FaWhatsapp } from "react-icons/fa";

/*
  Replace every URL below with your Unsplash image.
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
  Search ideas are in the comments. Everything is edited in this one place.
*/
const images = {
  cta: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1tZ1JMVU8S8hlEyZS2Rw9Y0QYHWD_WawFrdyahAOy7Q&s=10",
};

type Service = {
  title: string;
  desc: string;
  slug: string;
  // https://unsplash.com/s/photos/<service keyword>
  img: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

const services: Service[] = [
  {
    title: "Dental Implants",
    desc: "A permanent and natural-looking solution to replace missing teeth.",
    slug: "dental-implants",
    img: "https://images.unsplash.com/photo-1777444270707-850bfe730c10?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: FaTooth,
  },
  {
    title: "Root Canal Treatment",
    desc: "Save your natural tooth and relieve pain with advanced root canal care.",
    slug: "root-canal-treatment",
    img: "https://plus.unsplash.com/premium_photo-1722873143643-ea42854f97d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: FaTooth,
  },
  {
    title: "Teeth Whitening",
    desc: "Brighten your smile and remove stains with safe, professional whitening.",
    slug: "teeth-whitening",
    img: "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Sparkles,
  },
  {
    title: "Braces & Aligners",
    desc: "Straighten your teeth and improve your smile with modern orthodontic care.",
    slug: "braces-aligners",
    img: "https://plus.unsplash.com/premium_photo-1681997203595-e45e06abe034?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Smile,
  },
  {
    title: "Teeth Cleaning",
    desc: "Keep your gums healthy and your smile fresh with professional cleaning.",
    slug: "teeth-cleaning",
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Droplets,
  },
  {
    title: "Tooth Extraction",
    desc: "Safe and comfortable removal of damaged, decayed, or problematic teeth.",
    slug: "tooth-extraction",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ34FTADT-l0OpRlGyUTX1JXd-8zWYsoY9jlyyXUpFb_w&s=10",
    icon: FaTooth,
  },
  {
    title: "Crowns & Bridges",
    desc: "Restore the strength, function, and appearance of your teeth with custom crowns and bridges.",
    slug: "crowns-bridges",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2gfaxtvx5MidKE3kjGd3GvUNSuCrwg5q-ieix7YD6eHH-WxucqzoKKP0&s=10",
    icon: Crown,
  },
  {
    title: "Pediatric Dentistry",
    desc: "Gentle and friendly dental care for children, focused on healthy, lifelong smiles.",
    slug: "pediatric-dentistry",
    img: "https://plus.unsplash.com/premium_photo-1681967039743-37dc3a27f4ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Baby,
  },
];

const WA = "https://wa.me/919876543210";

export default function ServicesPage() {
  return (
    <main className="text-slate-800 bg-white">
      {/* PAGE BANNER */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#d3eef6] via-[#e3f4f8] to-white">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop&q=85"
          alt="Modern dental clinic interior"
          className="absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover mask-[linear-gradient(to_right,transparent,black_40%)] md:block"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14">
          <nav className="flex items-center gap-2 text-sm text-slate-800">
            <Link href="/" className="hover:text-[#0b5d57]">Home</Link>
            <ChevronRight size={14} />
            <span>Services</span>
          </nav>
          <h1 className="mt-5 font-serif text-4xl font-bold text-slate-900 md:text-5xl">
            Our Dental Services
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-700">
            Complete dental care for you and your family, from preventive care to advanced treatments, all under one roof.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, desc, slug, img, icon: Icon }) => (
            <article
              key={slug}
              className="flex flex-col overflow-hidden rounded-2xl bg-white p-1.5 shadow-md ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={img}
                alt={title}
                className="h-44 w-full rounded-xl bg-slate-100 object-cover"
              />
              <div className="flex flex-1 flex-col px-4 pb-5">
                <span className="-mt-7 mb-3 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#e4f5f2] text-[#0b7a75] shadow-sm">
                  <Icon size={24} />
                </span>
                <h2 className="font-serif text-xl font-bold leading-tight text-slate-900">
                  {title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">{desc}</p>
                <Link
                  href={`/services/${slug}`}
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#0b7a75] px-4 py-1.5 text-xs font-semibold text-[#0b4a62] transition hover:bg-[#0b5d57] hover:text-white"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONSULTATION BANNER */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <div className="relative grid items-center gap-6 overflow-hidden rounded-2xl bg-linear-to-r from-[#e8f5f8] via-[#e4f5f2] to-[#d3eef6] lg:grid-cols-[1fr_2fr_1fr]">
          <img
            src={images.cta}
            alt=""
            className="hidden h-full max-h-44 w-full object-cover mask-[linear-gradient(to_right,black_60%,transparent)] lg:block"
          />
          <div className="px-8 py-8 lg:border-l lg:border-slate-300 lg:py-6">
            <h2 className="font-serif text-2xl font-bold leading-tight text-slate-900 md:text-3xl">
              Not Sure Which Treatment Is Right for You?
            </h2>
            <p className="mt-2 max-w-md text-sm text-slate-700">
              Get a personalized consultation from our dentist and find the best care for your smile.
            </p>
          </div>
          <div className="px-8 pb-8 lg:p-8">
            <a
              href={WA}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b5d57] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#094a45]"
            >
              <FaWhatsapp size={18} /> Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}