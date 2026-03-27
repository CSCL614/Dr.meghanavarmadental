import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Clock, Tag } from "lucide-react";
import api from "../utils/api";

const fallbackBlogs = [
  { id: 1, title: "10 Daily Habits for Healthier Teeth",        category: "Oral Hygiene",    created_at: "2024-03-10", read_time: 4 },
  { id: 2, title: "Are Dental Implants Worth It in India?",     category: "Treatments",      created_at: "2024-02-28", read_time: 6 },
  { id: 3, title: "Invisalign vs Braces: Which Should You Choose?", category: "Orthodontics", created_at: "2024-02-15", read_time: 5 },
  { id: 4, title: "How to Deal with Dental Anxiety",            category: "Tips & Advice",   created_at: "2024-01-30", read_time: 3 },
  { id: 5, title: "The Truth About Teeth Whitening",            category: "Cosmetic",        created_at: "2024-01-12", read_time: 4 },
  { id: 6, title: "Pediatric Dentistry: Starting Early Matters",category: "Pediatric",       created_at: "2023-12-20", read_time: 5 }
];

const coverImages = [
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=380&fit=crop",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=380&fit=crop",
  "https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&h=380&fit=crop",
  "https://images.unsplash.com/photo-1560472355-536de3962603?w=600&h=380&fit=crop",
  "https://images.unsplash.com/photo-1571942676516-bcab84649e44?w=600&h=380&fit=crop",
  "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&h=380&fit=crop"
];

export default function Blog() {
  const [blogs, setBlogs] = useState(fallbackBlogs);

  useEffect(() => {
    api.get("/blogs").then((r) => { if (r.data?.length) setBlogs(r.data); }).catch(() => {});
  }, []);

  return (
    <>
      <Helmet>
        <title>Dental Blog – DentalCare India</title>
        <meta name="description" content="Expert dental tips, treatment guides, and oral health advice from India's top dentists." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-16">
        <div className="section text-center">
          <span className="badge bg-white/10 text-teal">Our Blog</span>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-white">Dental Health Insights</h1>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">Expert tips, treatment guides, and oral hygiene advice from India's top dental specialists.</p>
        </div>
      </section>

      <section className="section py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b, i) => (
            <motion.article
              key={b.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="card overflow-hidden group cursor-pointer"
            >
              <div className="overflow-hidden">
                <img
                  src={coverImages[i % coverImages.length]}
                  alt={b.title}
                  className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge text-xs">{b.category}</span>
                  {b.read_time && (
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={12} /> {b.read_time} min read
                    </span>
                  )}
                </div>
                <h2 className="font-serif text-base font-bold text-primary leading-snug group-hover:text-teal transition-colors">{b.title}</h2>
                {b.created_at && (
                  <p className="mt-2 text-xs text-slate-400">{new Date(b.created_at).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
                )}
                <button className="mt-4 text-sm font-semibold text-teal hover:underline">Read More →</button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
