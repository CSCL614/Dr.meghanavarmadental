import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Star, Clock, Award } from "lucide-react";
import api from "../utils/api";

const fallbackDoctors = [
  { id: 1, name: "Dr. Priya Sharma",   qualification: "MDS", specialization: "Cosmetic Dentist",   experience: 12, photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face", Clinic: { city: "Mumbai" } },
  { id: 2, name: "Dr. Rahul Mehta",    qualification: "MDS", specialization: "Implantologist",     experience: 15, photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face", Clinic: { city: "Delhi" } },
  { id: 3, name: "Dr. Ananya Gupta",   qualification: "MDS", specialization: "Orthodontist",       experience: 9,  photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face", Clinic: { city: "Bangalore" } },
  { id: 4, name: "Dr. Vikram Nair",    qualification: "BDS", specialization: "Pedodontist",        experience: 8,  photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face", Clinic: { city: "Chennai" } },
  { id: 5, name: "Dr. Neha Joshi",     qualification: "MDS", specialization: "Periodontist",       experience: 11, photo: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&h=400&fit=crop&crop=face", Clinic: { city: "Pune" } },
  { id: 6, name: "Dr. Sanjay Kapoor",  qualification: "MDS", specialization: "Endodontist",        experience: 13, photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face", Clinic: { city: "Hyderabad" } }
];

export default function Doctors() {
  const [items, setItems] = useState(fallbackDoctors);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    api.get("/doctors", { params: filter ? { specialization: filter } : {} })
      .then((r) => { if (r.data?.length) setItems(r.data); })
      .catch(() => {});
  }, [filter]);

  const displayed = filter
    ? items.filter((d) => d.specialization?.toLowerCase().includes(filter.toLowerCase()) || d.name?.toLowerCase().includes(filter.toLowerCase()))
    : items;

  return (
    <>
      <Helmet>
        <title>Our Doctors – DentalCare India</title>
        <meta name="description" content="Meet our team of MDS-qualified specialist dentists across India's top dental clinic network." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-16">
        <div className="section text-center">
          <span className="badge bg-white/10 text-teal">Our Team</span>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-white">Meet Our Expert Dentists</h1>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">700+ MDS-qualified specialists across 26 cities, trained at India's top dental institutes.</p>
        </div>
      </section>

      {/* Trust stats bar */}
      <div className="bg-white border-b py-4">
        <div className="section flex flex-wrap justify-center gap-8 text-center">
          {[
            { icon: Award, val: "700+", label: "Specialists" },
            { icon: Star,  val: "4.9/5", label: "Avg Rating" },
            { icon: Clock, val: "15+", label: "Years Avg Exp" }
          ].map(({ icon: Icon, val, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={18} className="text-teal" />
              <span className="font-bold text-primary">{val}</span>
              <span className="text-xs text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="section py-8">
        <div className="relative max-w-sm mx-auto">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
            placeholder="Search by name or specialization…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      {/* Doctor Cards */}
      <section className="section pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="card overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  loading="lazy"
                  src={d.photo || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face"}
                  alt={d.name}
                  className="h-60 w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* City badge */}
                <div className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary shadow">
                  {d.Clinic?.city || "India"}
                </div>
              </div>
              <div className="p-5">
                <span className="badge">{d.specialization}</span>
                <h3 className="mt-2 font-serif text-lg font-bold text-primary">{d.name}</h3>
                <p className="text-sm text-slate-500 mt-0.5">{d.qualification} • {d.experience}+ Years</p>
                {/* Star rating */}
                <div className="mt-2 flex items-center gap-1">
                  {[1,2,3,4,5].map((s) => <Star key={s} size={13} className="fill-gold text-gold" />)}
                  <span className="text-xs text-slate-400 ml-1">(4.9)</span>
                </div>
                <Link
                  to="/appointment"
                  className="mt-4 block text-center rounded-full bg-gradient-to-r from-teal to-primary py-2 text-sm font-semibold text-white hover:-translate-y-0.5 transition-transform shadow-md hover:shadow-teal/30"
                >
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        {displayed.length === 0 && (
          <div className="py-20 text-center text-slate-400">No doctors found matching "{filter}"</div>
        )}
      </section>
    </>
  );
}
