import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Smile, Zap, Heart, Shield, Star, Activity, Baby, CheckCircle2, ArrowRight } from "lucide-react";

const categories = ["All", "Preventive", "Cosmetic", "Surgical", "Pediatric"];

const serviceList = [
  {
    icon: Shield,  cat: "Preventive",
    name: "Teeth Cleaning & Scaling",
    desc: "Preventive oral hygiene care to remove plaque, tartar and keep gums healthy.",
    price: "₹1,000 – ₹3,000",
    features: ["Regular scaling", "Gum health check", "Polishing", "Oral hygiene tips"],
    color: "from-blue-400/20 to-blue-50", iconColor: "text-blue-500"
  },
  {
    icon: Star,  cat: "Cosmetic",
    name: "Teeth Whitening",
    desc: "Safe, effective laser-activated whitening for a brighter smile in a single visit.",
    price: "₹6,000 – ₹18,000",
    features: ["Laser-activated whitening", "8-shade improvement", "Single session", "Long-lasting results"],
    color: "from-gold/20 to-amber-50", iconColor: "text-gold"
  },
  {
    icon: Zap,  cat: "Surgical",
    name: "Dental Implants",
    desc: "Long-lasting titanium tooth replacement that looks, feels, and functions like a natural tooth.",
    price: "₹25,000 – ₹55,000",
    features: ["Titanium implants", "Bone grafting available", "3D planning", "Lifetime warranty"],
    color: "from-teal/20 to-teal/5", iconColor: "text-teal"
  },
  {
    icon: Activity,  cat: "Cosmetic",
    name: "Orthodontics / Braces & Aligners",
    desc: "Align your teeth and bite correction with traditional braces or invisible Invisalign aligners.",
    price: "₹35,000 – ₹2,20,000",
    features: ["Metal & ceramic braces", "Invisalign aligners", "3D smile simulation", "No-EMI options"],
    color: "from-purple-400/20 to-purple-50", iconColor: "text-purple-500"
  },
  {
    icon: Heart,  cat: "Surgical",
    name: "Root Canal Treatment (RCT)",
    desc: "Tooth-saving endodontic therapy performed painlessly with rotary instrumentation.",
    price: "₹3,000 – ₹12,000",
    features: ["Painless procedure", "Same-day RCT available", "Rotary endodontics", "Crown protection"],
    color: "from-rose-400/20 to-rose-50", iconColor: "text-rose-500"
  },
  {
    icon: Smile,  cat: "Cosmetic",
    name: "Smile Makeover",
    desc: "Comprehensive smile design combining veneers, whitening, contouring and bonding.",
    price: "₹30,000 – ₹3,00,000",
    features: ["Digital smile design", "Veneers & laminates", "Gum contouring", "Celebrity smiles"],
    color: "from-pink-400/20 to-pink-50", iconColor: "text-pink-500"
  },
  {
    icon: Baby,  cat: "Pediatric",
    name: "Pediatric Dentistry",
    desc: "Child-friendly dental care in a warm, fun environment designed to make kids feel comfortable.",
    price: "₹800 – ₹6,000",
    features: ["Fluoride treatment", "Pit & fissure sealants", "Milk tooth care", "Behaviour management"],
    color: "from-amber-400/20 to-amber-50", iconColor: "text-amber-500"
  },
  {
    icon: CheckCircle2,  cat: "Surgical",
    name: "Dentures & Bridges",
    desc: "Durable restoration for missing teeth — removable or fixed options to suit your needs.",
    price: "₹10,000 – ₹60,000",
    features: ["Fixed & removable", "Natural appearance", "Same-day fitting", "Implant-supported"],
    color: "from-slate-400/20 to-slate-50", iconColor: "text-slate-500"
  },
  {
    icon: Zap,  cat: "Preventive",
    name: "Emergency Dental Care",
    desc: "Immediate pain relief and trauma management available 24x7 in all major cities.",
    price: "₹1,500 – ₹8,000",
    features: ["24x7 availability", "Walk-in welcome", "Pain management", "Trauma care"],
    color: "from-red-400/20 to-red-50", iconColor: "text-red-500"
  }
];

export default function Services() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? serviceList : serviceList.filter((s) => s.cat === active);

  return (
    <>
      <Helmet>
        <title>Dental Services – DentalCare India</title>
        <meta name="description" content="Explore our full range of dental services including implants, whitening, orthodontics, and more across India." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-16">
        <div className="section text-center">
          <span className="badge bg-white/10 text-teal">What We Offer</span>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-white">Our Dental Services</h1>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            From routine check-ups to full smile transformations — advanced care at affordable prices.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-[73px] z-30 bg-white border-b shadow-sm">
        <div className="section flex gap-2 py-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                active === cat ? "bg-primary text-white shadow" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Service Cards */}
      <section className="section py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ icon: Icon, name, desc, price, features, color, iconColor, cat }, i) => (
            <motion.div
              key={name}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card p-6 flex flex-col group"
            >
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} ${iconColor} mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={26} />
              </div>
              <span className="badge text-xs mb-2">{cat}</span>
              <h2 className="text-lg font-bold text-primary font-serif">{name}</h2>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed flex-1">{desc}</p>
              <ul className="mt-4 space-y-1">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                    <CheckCircle2 size={13} className="text-teal shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-bold text-teal">{price}</span>
                <Link to="/appointment" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-teal transition-colors">
                  Book Now <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
