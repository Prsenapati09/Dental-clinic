import {
  CalendarDays,
  Users,
  Star,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Gem,
  MonitorSmartphone,
  ShieldCheck,
  Heart,
  Quote,
  Smile,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

/* Put your images in /public/images and update these paths */
const services = [
  { title: "Dental Implants", desc: "Replace missing teeth with a long-lasting solution.", img: "https://images.unsplash.com/photo-1777444270707-850bfe730c10?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { title: "Root Canal Treatment", desc: "Save your natural tooth and relieve pain.", img: "https://plus.unsplash.com/premium_photo-1722873143643-ea42854f97d1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { title: "Teeth Whitening", desc: "Get a brighter, more confident smile.", img: "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { title: "Braces & Aligners", desc: "Straighten your teeth for a healthier smile.", img: "https://plus.unsplash.com/premium_photo-1681997203595-e45e06abe034?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { title: "Teeth Cleaning", desc: "Remove plaque and keep your gums healthy.", img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { title: "Tooth Extraction", desc: "Safe and comfortable tooth removal.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ34FTADT-l0OpRlGyUTX1JXd-8zWYsoY9jlyyXUpFb_w&s=10" },
  { title: "Crowns & Bridges", desc: "Restore strength, function and appearance.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2gfaxtvx5MidKE3kjGd3GvUNSuCrwg5q-ieix7YD6eHH-WxucqzoKKP0&s=10" },
  { title: "Pediatric Dentistry", desc: "Gentle dental care for children.", img: "https://plus.unsplash.com/premium_photo-1681967039743-37dc3a27f4ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
];

const why = [
  { icon: Gem, title: "Expert Care", desc: "Experienced dentist with a patient-first approach." },
  { icon: MonitorSmartphone, title: "Modern Technology", desc: "Advanced and safe dental equipment." },
  { icon: ShieldCheck, title: "Hygienic & Safe", desc: "Strict sterilization and infection control." },
  { icon: Heart, title: "Comfortable Experience", desc: "Gentle, friendly and stress-free care." },
];

const testimonials = [
  { name: "Rohit Mehta", text: "Excellent care and a very friendly experience. The treatment was painless and well explained.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5xWPdafWlFvvzV4NoMYUX4KBW_I3VCiFVYCgzXIJIvw&s=10" },
  { name: "Neha Kapoor", text: "The clinic is clean, modern and well-managed. Highly recommend for anyone looking for a good dentist.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_icZkkRREevRA6maKgxm5t6PBztito5-iOR4O7rgRzw&s=10" },
  { name: "Aman Verma", text: "Very professional and caring. My dental implant treatment was a great experience.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLhn7-925kTJ_Vdvxq7iLHKV1l8pBGSyGYKTD6sex5vg&s=10" },
];

const faqs = [
  { q: "How do I book an appointment?", a: "Tap any Book Appointment button to message us on WhatsApp, or call the clinic during working hours." },
  { q: "Is a root canal treatment painful?", a: "With modern anaesthesia and technique, most patients feel little to no pain during the procedure." },
  { q: "How often should I visit a dentist?", a: "A check-up and cleaning every six months is recommended for most people." },
  { q: "Do you treat children?", a: "Yes. We offer gentle pediatric dentistry for children of all ages." },
];

const stats = [
  { icon: CalendarDays, value: "8+ Years", label: "Experience" },
  { icon: Users, value: "2,000+", label: "Happy Patients" },
  { icon: Star, value: "4.9/5", label: "Patient Rating" },
];

const servicePaths: Record<string, string> = {
  "Dental Implants": "/services/dental-implants",
  "Root Canal Treatment": "/services/root-canal",
  "Teeth Whitening": "/services/teeth-whitening",
  "Braces & Aligners": "/services/braces-aligners",
  "Teeth Cleaning": "/services/teeth-cleaning",
  "Tooth Extraction": "/services/tooth-extraction",
  "Crowns & Bridges": "/services/crowns-bridges",
  "Pediatric Dentistry": "/services/pediatric-dentistry",
};

const WA = "https://wa.me/919876543210";

export default function Home() {
  return (
    <>
      <main className="text-slate-800">
        {/* HERO */}
        {/* <section id="home" className="relative overflow-hidden bg-gradient-to-r from-[#d9f0f5] via-[#e8f5f8] to-white">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-2">
            <div className="py-14 lg:py-20">
              <span className="inline-block rounded-full bg-[#c5e8e4] px-3 py-1 text-xs font-medium text-[#0b5d57]">
                Your Smile, Our Priority
              </span>
              <h1 className="mt-4 font-serif text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
                A Healthier Smile Starts Here.
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-slate-700">
                Comprehensive dental care with modern technology, personalized treatment, and a gentle approach for the whole family.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={WA} className="flex items-center gap-2 rounded-lg bg-[#0b5d57] px-6 py-3 text-sm font-semibold text-white hover:bg-[#094a45]">
                  <FaWhatsapp size={18} /> Book Appointment <ArrowRight size={16} />
                </a>
                <a href="#services" className="rounded-lg border border-[#0b5d57] bg-white px-6 py-3 text-sm font-semibold text-[#0b5d57] hover:bg-[#f0faf9]">
                  Our Services
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-8">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="flex items-center gap-3">
                    <Icon size={30} strokeWidth={1.5} className="text-[#0b4a62]" />
                    <div className="leading-tight">
                      <p className="text-sm font-bold">{value}</p>
                      <p className="text-xs text-slate-600">{label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative flex h-full items-end justify-center">
              <img src="https://images.unsplash.com/photo-1758691462651-611d730c5272?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Dentist smiling in clinic" className="max-h-[520px] w-full object-cover object-top" />
            </div>
          </div>
        </section> */}
        
        <section
          id="home"
          className="relative overflow-hidden bg-[#f2f8fa]"
        >
          <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d9efeb] opacity-60 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">

            {/* LEFT CONTENT */}
            <div className="relative z-10">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#b9ded7] bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#176b87]">
                <span className="h-2 w-2 rounded-full bg-[#54b8ac]" />
                YOUR SMILE, OUR PRIORITY
              </span>

              <h1 className="mt-7 max-w-xl font-serif text-5xl font-bold leading-[1.12] tracking-tight text-slate-900 md:text-6xl lg:text-[68px]">
                Confident Smiles.
                <span className="mt-2 block text-[#176b87]">
                  Healthier Lives.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
                Experience comfortable and comprehensive dental care
                with modern technology, expert attention, and a
                gentle approach to every smile.
              </p>

              {/* BUTTONS */}
              <div className="mt-9 flex flex-wrap items-center gap-4">

                <a
                  href={WA}
                  className="group flex items-center gap-3 rounded-xl bg-[#176b87] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#176b87]/20 transition hover:-translate-y-1 hover:bg-[#125a73]"
                >
                  <FaWhatsapp size={19} />
                  Book Appointment
                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="#services"
                  className="rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-[#176b87] hover:text-[#176b87]"
                >
                  Explore Treatments
                </a>

              </div>

              {/* STATS */}
              <div className="mt-12 grid grid-cols-3 gap-5 border-t border-slate-200 pt-8">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="flex flex-col gap-2">
                    <Icon
                      size={25}
                      strokeWidth={1.6}
                      className="text-[#176b87]"
                    />
                    <p className="text-lg font-bold text-slate-900">
                      {value}
                    </p>
                    <p className="text-xs leading-5 text-slate-500">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* RIGHT IMAGE */}
            <div className="relative mx-auto w-full max-w-135">

              {/* Decorative background */}
              <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full border-24px border-[#d8eeea]" />

              <div className="relative overflow-hidden rounded-4xl bg-[#dcefeb] shadow-2xl shadow-slate-900/10">

                <img
                  src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=1000&auto=format&fit=crop&q=85"
                  alt="Professional dental care in a modern clinic"
                  className="h-107.5 w-full object-cover object-center md:h-137.5"
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-900/30 via-transparent to-transparent" />

                {/* Image caption */}
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-md">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#0b7770]">
                    Your Dental Care Partner
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-slate-900">
                    Every Smile Deserves the Best Care.
                  </h3>
                </div>

              </div>

              {/* Floating card */}
              <div className="absolute -left-5 top-12 hidden rounded-2xl border border-white bg-white p-4 shadow-xl sm:block md:-left-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e3f3ef] text-[#0b7770]">
                    <Smile size={25} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Smile With Confidence
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Care for every smile
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="bg-[#f4fafc] py-14">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">OUR SERVICES</p>
                <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">Comprehensive Dental Care</h2>
              </div>
              <Link href="/services" className="flex items-center gap-1 text-sm font-semibold text-[#176b87]">
                View All Services <ArrowRight size={14} />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((s) => (
                <Link key={s.title} href={servicePaths[s.title]} className="group flex gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <img src={s.img} alt={s.title} className="h-24 w-24 shrink-0 rounded-lg bg-slate-100 object-cover" />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-xs text-slate-600">{s.desc}</p>
                    </div>
                    <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#e0f2f1] text-[#0b5d57]">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="bg-[#e4f5f2] py-10">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-[1fr_3fr]">
            <div className="lg:border-r lg:border-slate-300 lg:pr-8">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">WHY CHOOSE US</p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">Trusted Dental Care for Your Family</h2>
              <div className="mt-3 h-0.5 w-8 bg-[#0b4a62]" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {why.map(({ icon: Icon, title, desc }) => (
                <div key={title}>
                  <Icon size={30} strokeWidth={1.5} className="text-[#0b7a75]" />
                  <h3 className="mt-3 text-sm font-bold">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DENTIST + CLINIC */}
        <section id="about" className="py-12 bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:divide-x lg:divide-slate-200 ">
            <div id="doctors" className="flex flex-col gap-6 sm:flex-row">
              <img src="https://media.istockphoto.com/id/657464974/photo/charming-young-medical-expert.jpg?s=612x612&w=0&k=20&c=4-PhDQ-staX5ac5d_xOj1EvOAI5W7pB3O06nX0it2rI=" alt="Dr. Priya Sharma" className="h-64 w-full rounded-xl bg-slate-100 object-cover sm:w-52" />
              <div className="self-center">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">MEET YOUR DENTIST</p>
                <h2 className="mt-1 font-serif text-3xl font-bold">Dr. Priya Sharma</h2>
                <p className="mt-1 text-xs text-slate-600">BDS, MDS (Conservative Dentistry)</p>
                <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-700">
                  A dedicated dental professional with 8+ years of experience in providing high-quality, compassionate dental care for patients of all ages.
                </p>
                <a href="#about" className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#0b4a62] px-4 py-2 text-xs font-semibold text-white">
                  Know More About Me <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div id="gallery" className="lg:pl-10">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">OUR CLINIC</p>
              <h2 className="mt-1 font-serif text-2xl font-bold">A Look Inside Our Clinic</h2>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {["https://www.geetanjalihospital.co.in/img/media/cache/blogs/02/825x408/1010/01.jpg",
                 "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-R35VtgFu7qpL7Kb8pKz_GtKGNNEGK-wMucXQFGEJ5S36tA5vhrNVk5WU&s=10",
                  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxcnT4jYK3FBbnc1K_MXtvPHvKTB15JCskELCjodXl11xnCQ-oRhO5Vm0&s=10"].map((n) => (
                  <img key={n} src={`${n}`} alt="Clinic interior" className="h-28 w-full rounded-lg bg-slate-100 object-cover" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="pb-12 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 lg:grid-cols-[1fr_3fr]">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">PATIENT TESTIMONIALS</p>
              <h2 className="mt-1 font-serif text-3xl font-bold">What Our Patients Say</h2>
              <div className="mt-5 flex gap-3">
                <button aria-label="Previous" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 hover:bg-slate-50">
                  <ArrowLeft size={16} />
                </button>
                <button aria-label="Next" className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 hover:bg-slate-50">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((t) => (
                <div key={t.name} className="rounded-xl border border-slate-100 bg-white p-5 shadow-md">
                  <Quote size={18} className="fill-[#0b4a62] text-[#0b4a62]" />
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">“{t.text}”</p>
                  <div className="mt-4 flex items-center gap-3">
                    <img src={t.img} alt={t.name} className="h-9 w-9 rounded-full bg-slate-200 object-cover" />
                    <div>
                      <p className="text-xs font-semibold">{t.name}</p>
                      <div className="mt-0.5 flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} className="fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ + CTA */}
        <section id="faqs" className="pb-14 bg-linear-to-r from-[#d9f0f5] via-[#e8f5f8] to-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_1.4fr_1.2fr]">
            <div className="self-center">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-slate-600">FREQUENTLY ASKED QUESTIONS</p>
              <h2 className="mt-1 font-serif text-3xl font-bold leading-tight">Have Questions? We’ve Got Answers.</h2>
            </div>

            <div className="space-y-3 lg:border-l lg:border-slate-200 lg:pl-8">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-md border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold">
                    {f.q}
                    <ChevronDown size={16} className="transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-xl bg-[#0b4a6f] p-8 text-white">
              <Smile size={120} strokeWidth={1} className="absolute -right-4 top-2 text-white/10" />
              <h3 className="relative font-serif text-2xl font-bold leading-snug">
                Ready to Take Care of Your Smile?
              </h3>
              <p className="relative mt-3 max-w-55 text-xs text-slate-200">
                Book your dental appointment on WhatsApp in just one click.
              </p>
              <a href={WA} className="relative mt-5 inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-[#0b4a62]">
                <FaWhatsapp size={16} /> Book Appointment
              </a>
            </div>
          </div>
        </section>
      </main>

    </>
  );
}