"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, ArrowLeftRight, Building2, Syringe, Users, Star } from "lucide-react";
import { FaTooth } from "react-icons/fa";

/*
  Replace every URL below with your Unsplash image.
  Right-click the photo on Unsplash -> "Copy image address", then paste here.
  Everything is edited in this one place (images object + items array).
*/


type Category = "Clinic" | "Treatment" | "Before & After" | "Happy Patients";
type Filter = "All" | Category;

type Item =
  | { type: "photo"; category: "Clinic" | "Treatment" | "Happy Patients"; img: string }
  | { type: "compare"; category: "Before & After"; image:string; title: string };

const items: Item[] = [
  // https://unsplash.com/s/photos/clinic-reception
  { type: "photo", category: "Clinic", img: "https://i.pinimg.com/736x/0c/50/53/0c505378e22a6c6c29a67d89c6cbdfe9.jpg" },
  // https://unsplash.com/s/photos/dental-chair
  { type: "photo", category: "Clinic", img: "https://thumbs.dreamstime.com/b/modern-dental-clinic-white-minimalist-interior-design-featuring-chair-equipment-bright-room-concept-healthcare-395998792.jpg" },
  // https://unsplash.com/s/photos/waiting-room
  { type: "photo", category: "Clinic", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBz_7RcUr8rH-A7mWVjDa-ZbHzkKgr5y1l-hY9HLt3F2dRHxdqZWcybDc&s=10" },
  // https://unsplash.com/s/photos/teeth-whitening
  {
    type: "compare",
    category: "Before & After",
    title: "Teeth Whitening",
    image:"https://dental101.in/wp-content/uploads/2025/09/istockphoto-1492174304-612x612-1.jpg"
  },
  // https://unsplash.com/s/photos/braces
  {
    type: "compare",
    category: "Before & After",
    title: "Braces & Aligners",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrXKAOsspSVjUDu-HMO51n8XsMhC3kedf8oMxZz7uEpw&s=10",
  },
  // https://unsplash.com/s/photos/dental-crown
  {
    type: "compare",
    category: "Before & After",
    title: "Crowns & Bridges",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrXKAOsspSVjUDu-HMO51n8XsMhC3kedf8oMxZz7uEpw&s=10"
  },
  // https://unsplash.com/s/photos/dental-implant
  { type: "photo", category: "Treatment", img: "https://images.unsplash.com/photo-1777444270707-850bfe730c10?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  // https://unsplash.com/s/photos/child-dentist
  { type: "photo", category: "Happy Patients", img: "https://plus.unsplash.com/premium_photo-1681967039743-37dc3a27f4ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  // https://unsplash.com/s/photos/dental-xray
  { type: "photo", category: "Treatment", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDz_dIlRsYfc9lqkRCQv9LZ939goybqm_LWhyGXZW12Q&s=10" },
];

const filters: { label: Filter; icon?: React.ReactNode }[] = [
  { label: "All" },
  { label: "Clinic", icon: <FaTooth size={18} /> },
  { label: "Treatment", icon: <Syringe size={18} /> },
  { label: "Before & After", icon: <Users size={18} /> },
  { label: "Happy Patients", icon: <Star size={18} /> },
];

function CategoryPill({ category }: { category: Category }) {
  const Icon = category === "Clinic" ? Building2 : category === "Treatment" ? Syringe : Users;
  return (
    <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow">
      <Icon size={14} className="text-[#0b7a75]" /> {category}
    </span>
  );
}

export default function GalleryPage() {
  const [active, setActive] = useState<Filter>("All");
  const visible = items.filter((i) => active === "All" || i.category === active);

  return (
    <main className="text-slate-800 bg-white">
      {/* PAGE BANNER */}
      <section className="relative overflow-hidden bg-linear-to-r from-[#d3eef6] via-[#e3f4f8] to-white">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&auto=format&fit=crop&q=85"
          alt=""
          className="absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover mask-[linear-gradient(to_right,transparent,black_40%)] md:block"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14">
          <nav className="flex items-center gap-2 text-sm text-slate-800">
            <Link href="/" className="hover:text-[#0b5d57]">Home</Link>
            <ChevronRight size={14} />
            <span>Gallery</span>
          </nav>
          <h1 className="mt-5 font-serif text-4xl font-bold text-slate-900 md:text-5xl">Our Gallery</h1>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-slate-700">
            A look at our clinic, treatments, and the smiles we&apos;ve transformed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        {/* FILTERS */}
        <div className="flex flex-wrap justify-center gap-3">
          {filters.map(({ label, icon }) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                onClick={() => setActive(label)}
                className={`flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "border-[#0b7a75] bg-[#0b7a75] text-white"
                    : "border-[#0b7a75] bg-white text-slate-800 hover:bg-[#e4f5f2]"
                }`}
              >
                {icon && <span className={isActive ? "text-white" : "text-[#0b7a75]"}>{icon}</span>}
                {label}
              </button>
            );
          })}
        </div>

        {/* GRID */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, i) =>
            item.type === "photo" ? (
              <div key={i} className="relative h-52 overflow-hidden rounded-2xl bg-slate-100 shadow-md">
                <img
                  src={item.img}
                  alt={item.category}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                <CategoryPill category={item.category} />
              </div>
            ) : (
              <div key={i} className="overflow-hidden rounded-2xl bg-slate-100 shadow-md">
                <div className="relative h-40  w-full">
                  <img src={item.image} alt={`${item.title}`} className="h-full w-full object-cover" />
                </div>
                <div className="flex items-center justify-center gap-2 bg-slate-100 py-3 text-sm font-semibold text-slate-800">
                  <FaTooth size={18} className="text-[#0b7a75]" /> {item.title}
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </main>
  );
}