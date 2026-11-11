import Link from "next/link";
import {
  CalendarDays,
  Users,
  Star,
  Target,
  Gem,
  Heart,
  ShieldCheck,
  MonitorSmartphone,
  Flower2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/*
  Replace every URL below with your Unsplash image.
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
  Search ideas are in the comments. Everything is edited in this one place.
*/
const images = {
  gallery: [
    "https://bestdentaldeals.in/wp-content/uploads/2025/11/Economy-Setup-scaled-1.webp",
    "https://media.licdn.com/dms/image/v2/D5612AQEbahL4LEpkeQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1681259914737?e=2147483647&v=beta&t=uxjbHk0XNDSulQtEGP8NpSl_G9NxDg9EWs1gh9eMhTw",
    "https://canopy.sfo2.cdn.digitaloceanspaces.com/public/Uploads/dental-treatment-room-v2__FocusFillWzEwMDAsODAwLGZhbHNlLDBd.jpeg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSbmUOxMjKjEYh8aZFvudXS8cGWcb_b90K7fOAXwC20g&s=10",
  ],
  // https://unsplash.com/s/photos/tooth-model
  cta: "https://img.magnific.com/free-photo/dental-implants-surgery-concept-pen-tool-created-clipping-path-included-jpeg-easy-composite_460848-10421.jpg?semt=ais_hybrid&w=740&q=80",
};

const WA = "https://wa.me/919876543210";

const stats = [
  { icon: CalendarDays, value: "8+ Years", label: "of Clinical Experience" },
  { icon: Users, value: "2,000+", label: "Happy Patients" },
  { icon: Star, value: "4.9/5", label: "Patient Rating" },
];

const mission = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To deliver exceptional dental care with integrity, compassion and a focus on long-term oral health.",
  },
  {
    icon: Gem,
    title: "Our Vision",
    text: "To be a trusted dental care destination known for quality, innovation and patient satisfaction.",
  },
  {
    icon: Heart,
    title: "Our Values",
    values: ["Care", "Trust", "Hygiene", "Excellence", "Patient First"],
  },
];

const why = [
  { icon: ShieldCheck, title: "Expert & Experienced", text: "Personalized care from a qualified specialist." },
  { icon: MonitorSmartphone, title: "Modern Technology", text: "Advanced, safe and effective treatments." },
  { icon: Flower2, title: "Hygienic & Safe", text: "Strict sterilization and infection control." },
  { icon: Users, title: "Patient-Focused", text: "A comfortable, friendly and stress-free experience." },
];

export default function AboutPage() {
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
          <nav className="flex items-center gap-2 text-xs text-slate-700">
            <Link href="/" className="hover:text-[#0b5d57]">Home</Link>
            <ChevronRight size={12} />
            <span>About Us</span>
          </nav>
          <h1 className="mt-5 font-serif text-4xl font-bold text-slate-900 md:text-5xl">
            About Our Clinic
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-700">
            Providing trusted, compassionate, and modern dental care for healthy, confident smiles.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="mx-auto  grid max-w-7xl items-center gap-10 px-6 py-12 lg:grid-cols-2 ">
        <img
          src="https://skydecengineers.com/wp-content/uploads/2023/08/Why-is-the-Reception-Area-so-Powerful.jpg"
          alt="SmileCare clinic reception"
          className="h-72 w-full rounded-2xl bg-slate-100 object-cover shadow-sm"
        />
        <div>
          <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">OUR STORY</p>
          <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            A Dental Clinic Built on Care, Trust and Expertise
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            SmileCare Dental Clinic was founded with a simple goal — to provide high-quality, patient-centered dental care in a comfortable and friendly environment. We combine modern technology, advanced treatments, and a gentle approach to help you and your family maintain healthy, confident smiles.
          </p>
        </div>
      </section>

      {/* DENTIST + STATS */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-[auto_1.4fr_1fr]">
          <img
            src="https://media.istockphoto.com/id/657464974/photo/charming-young-medical-expert.jpg?s=612x612&w=0&k=20&c=4-PhDQ-staX5ac5d_xOj1EvOAI5W7pB3O06nX0it2rI="
            alt="Dr. Priya Sharma"
            className="h-64 w-full rounded-xl bg-slate-100 object-cover lg:w-60"
          />
          <div className="lg:border-r lg:border-slate-200 lg:pr-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">MEET YOUR DENTIST</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">Dr. Priya Sharma</h2>
            <p className="mt-1 text-sm text-slate-700">BDS, MDS (Conservative Dentistry)</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-700">
              A dedicated and experienced dentist with a passion for restorative and cosmetic dentistry. Dr. Priya is committed to providing personalized, painless and long-lasting dental solutions for patients of all ages.
            </p>
            <Link
              href="#"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0b4a62] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#093b4f]"
            >
              View Qualifications <ArrowRight size={16} />
            </Link>
          </div>
          <div className="space-y-6 lg:pl-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-4">
                <Icon size={34} strokeWidth={1.5} className="text-[#0b7a75]" />
                <p className="text-sm">
                  <span className="block font-bold text-slate-900">{value}</span>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid gap-8 rounded-2xl bg-[#e4f5f2] p-8 lg:grid-cols-[1fr_1fr_1fr_1fr] lg:items-center">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-slate-900">
              Our Mission &amp; Values
            </h2>
            <div className="mt-3 h-0.5 w-8 bg-[#0b7a75]" />
          </div>
          {mission.map((m) => (
            <div key={m.title} className="lg:border-l lg:border-slate-300 lg:pl-6">
              <m.icon size={30} strokeWidth={1.5} className="text-[#0b7a75]" />
              <h3 className="mt-2 text-sm font-bold text-slate-900">{m.title}</h3>
              {m.text ? (
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{m.text}</p>
              ) : (
                <p className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-700">
                  {m.values?.map((v, i) => (
                    <span key={v} className="flex items-center gap-2">
                      {i > 0 && <span className="text-slate-400">•</span>}
                      {v}
                    </span>
                  ))}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CLINIC GALLERY */}
      <section id="gallery" className="mx-auto max-w-7xl px-6 pb-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">OUR CLINIC</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">A Look Inside Our Clinic</h2>
          </div>
          <Link
            href="#"
            className="flex items-center gap-2 rounded-full border border-slate-800 px-4 py-2 text-xs font-semibold hover:bg-slate-50"
          >
            View Full Gallery <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {images.gallery.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Clinic interior"
              className="h-40 w-full rounded-xl bg-slate-100 object-cover shadow-sm"
            />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_4fr]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">WHY PATIENTS TRUST US</p>
            <h2 className="mt-1 font-serif text-3xl font-bold leading-tight text-slate-900">
              Why Choose SmileCare?
            </h2>
            <div className="mt-3 h-0.5 w-8 bg-[#0b7a75]" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center lg:border-l lg:border-slate-200 lg:px-4">
                <Icon size={30} strokeWidth={1.5} className="mx-auto text-[#0b7a75]" />
                <h3 className="mt-2 text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="mx-auto max-w-7xl px-6 pb-14">
        <div className="relative grid items-center gap-6 overflow-hidden rounded-2xl bg-linear-to-r from-[#0b4a6f] to-[#0b5a7a] text-white lg:grid-cols-[1fr_2fr_1fr]">
          <img
            src={images.cta}
            alt=""
            className="hidden h-full max-h-44 w-full object-cover mask-[linear-gradient(to_right,black_60%,transparent)] lg:block"
          />
          <div className="px-8 py-8 lg:px-0 lg:py-6">
            <h2 className="font-serif text-2xl font-bold md:text-3xl">Ready to Restore Your Smile?</h2>
            <p className="mt-2 max-w-md text-sm text-slate-200">
              Book your dental appointment on WhatsApp and get expert care at SmileCare Dental Clinic.
            </p>
          </div>
          <div className="px-8 pb-8 lg:border-l lg:border-white/30 lg:p-8">
            <a
              href={WA}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#0b4a62] hover:bg-slate-100"
            >
              <FaWhatsapp size={18} className="text-green-600" /> Book Appointment
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}