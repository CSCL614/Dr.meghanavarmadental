import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Shield, Clock, Award, ChevronDown, ChevronUp,
  Smile, Zap, Heart, Activity, Users, MapPin, ArrowRight
} from "lucide-react";

/* ─── DATA ─────────────────────────────────────────── */
const stats = [
  { icon: MapPin,   value: 600,  suffix: "+", label: "Clinics Across India" },
  { icon: Users,    value: 1000, suffix: "K+", label: "Happy Patients" },
  { icon: Award,    value: 25,   suffix: "+", label: "Years of Excellence" },
  { icon: Activity, value: 700,  suffix: "+", label: "Expert Dentists" }
];

const services = [
  { icon: Smile,    title: "Teeth Whitening",         desc: "Brighten your smile by up to 8 shades safely.", color: "from-teal/20 to-teal/5",   iconColor: "text-teal" },
  { icon: Zap,      title: "Dental Implants",          desc: "Permanent, natural-looking tooth replacement.", color: "from-gold/20 to-gold/5",   iconColor: "text-gold" },
  { icon: Heart,    title: "Smile Makeover",           desc: "Full-smile transformation crafted for you.",   color: "from-pink-200/60 to-pink-50", iconColor: "text-pink-500" },
  { icon: Shield,    title: "Root Canal Treatment",    desc: "Pain-free therapy that saves your tooth.",     color: "from-blue-200/60 to-blue-50", iconColor: "text-blue-500" },
  { icon: Star,     title: "Teeth Cleaning",           desc: "Deep scaling & polishing for healthier gums.", color: "from-purple-200/60 to-purple-50", iconColor: "text-purple-500" },
  { icon: Activity, title: "Orthodontics & Aligners",  desc: "Invisible braces for perfectly aligned teeth.", color: "from-amber-200/60 to-amber-50", iconColor: "text-amber-500" }
];

const doctors = [
  { name: "Dr. Priya Sharma",   spec: "Cosmetic Dentist",    exp: 12, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face" },
  { name: "Dr. Rahul Mehta",    spec: "Implantologist",      exp: 15, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face" },
  { name: "Dr. Ananya Gupta",   spec: "Orthodontist",        exp: 9,  img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face" }
];

const testimonials = [
  { name: "Riya Kapoor",    city: "Mumbai",    rating: 5, text: "The best dental experience I've ever had! Dr. Sharma transformed my smile completely. Highly recommend DentalCare India.", avatar: "https://i.pravatar.cc/80?img=1" },
  { name: "Arjun Verma",   city: "Delhi",     rating: 5, text: "Got my implants done here. Painless procedure and the results are incredible. The staff is very warm and professional.", avatar: "https://i.pravatar.cc/80?img=12" },
  { name: "Sneha Patel",   city: "Bangalore", rating: 5, text: "Amazing team! My smile makeover exceeded all expectations. Worth every rupee. Will definitely be coming back.", avatar: "https://i.pravatar.cc/80?img=9" }
];

const faqs = [
  { q: "Do you provide 24x7 emergency dental care?", a: "Yes! We offer 24x7 emergency dental support in all major cities across India. Call our helpline or book online for urgent care." },
  { q: "Are your treatments covered by insurance?", a: "We work with all major health insurance providers in India. Our billing team will help you maximize your coverage during the booking process." },
  { q: "What teeth whitening method do you use?", a: "We use the latest laser-assisted whitening combined with FDA-approved bleaching agents for safe, long-lasting results in just one session." },
  { q: "How do I know if I need a root canal?", a: "Common signs include persistent toothache, sensitivity to hot/cold, swollen gums, or darkening of the tooth. Book a free consultation for a proper diagnosis." },
  { q: "What is the cost of dental implants?", a: "Dental implants at DentalCare India start from ₹25,000 per tooth. The final cost depends on bone quality, implant brand, and other individual factors." }
];

/* ─── ANIMATED COUNTER ─────────────────────────────── */
function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.ceil(value / 60);
          const timer = setInterval(() => {
            start += step;
            if (start >= value) { setCount(value); clearInterval(timer); }
            else setCount(start);
          }, 20);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── FAQ ITEM ──────────────────────────────────────── */
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-primary hover:text-teal transition-colors"
      >
        {q}
        {open ? <ChevronUp size={18} className="shrink-0 text-teal" /> : <ChevronDown size={18} className="shrink-0" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-slate-500 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── PAGE ──────────────────────────────────────────── */
export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrentTestimonial((c) => (c + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <Helmet>
        <title>DentalCare India – Premium Dental Clinics Across India</title>
        <meta name="description" content="India's most trusted dental care network. Advanced technology, expert dentists, and 600+ clinics across 26 cities." />
      </Helmet>

      {/* ── HERO ── */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0A2342 0%, #0e3a6e 50%, #00B4D8 100%)"
        }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-teal/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-white/5 blur-2xl" />

        <div className="section relative z-10 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="badge mb-6 bg-white/10 text-teal border border-teal/30">India's #1 Dental Network</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold text-white leading-tight font-serif"
            >
              Your Perfect <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-gold">Smile</span> Starts <br />
              Here
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-slate-300 text-lg max-w-md"
            >
              Advanced dental care with expert specialists across 600+ clinics in India. Book your appointment today.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/appointment" className="btn-gold">Book Free Consultation</Link>
              <Link to="/services" className="btn-outline">Our Services</Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              {["✔️ ISO Certified", "✔️ NABH Accredited", "✔️ Pain-Free Technology"].map((b) => (
                <span key={b} className="text-xs text-teal/80 font-medium">{b}</span>
              ))}
            </motion.div>
          </div>

          {/* Hero image card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?w=600&h=600&fit=crop&crop=center"
                alt="Dental care"
                className="w-full max-w-md mx-auto rounded-3xl object-cover shadow-2xl"
              />
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-xl">
                <p className="text-xs font-semibold text-slate-500">Today's Appointments</p>
                <p className="text-2xl font-bold text-primary mt-0.5">1,248</p>
                <p className="text-xs text-teal mt-0.5">▲ 12% vs yesterday</p>
              </div>
              <div className="absolute -top-4 -right-4 rounded-2xl bg-white p-4 shadow-xl">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((i) => <Star key={i} size={14} className="fill-gold text-gold" />)}
                </div>
                <p className="text-xs font-semibold text-slate-600 mt-1">3 Lakh+ Reviews</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-white py-10 shadow-sm">
        <div className="section grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, suffix, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-1">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 text-teal mb-1">
                <Icon size={22} />
              </div>
              <p className="text-3xl font-bold text-primary font-serif">
                <Counter value={value} suffix={suffix} />
              </p>
              <p className="text-xs text-slate-500 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section py-20">
        <div className="text-center mb-12">
          <span className="badge">What We Offer</span>
          <h2 className="section-heading mt-3">World-Class Dental Services</h2>
          <p className="section-sub mx-auto">From routine check-ups to complete smile makeovers — we have you covered.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc, color, iconColor }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="card p-6 group cursor-pointer"
            >
              <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} ${iconColor} mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-bold text-primary">{title}</h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal hover:gap-2 transition-all">
                Learn More <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/services" className="btn-primary">View All Services</Link>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="bg-gradient-to-br from-primary to-[#0e3a6e] py-20">
        <div className="section">
          <div className="text-center mb-12">
            <span className="badge bg-white/10 text-teal">Why DentalCare India</span>
            <h2 className="section-heading mt-3 text-white">The DentalCare Difference</h2>
            <p className="section-sub mx-auto text-slate-400">We combine technology, expertise and compassion for exceptional outcomes.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Shield, title: "ISO & NABH Certified",         desc: "All clinics follow the highest hygiene and safety standards certified by leading Indian & international bodies.",   color: "bg-teal/20 text-teal" },
              { icon: Zap,    title: "Latest Technology",              desc: "From digital X-rays to laser-guided implants and 3D smile design — we only use state-of-the-art equipment.",     color: "bg-gold/20 text-gold" },
              { icon: Heart,  title: "Pain-Free Treatments",          desc: "Our anxiety-free, virtually painless methods ensure comfort from the first minute to the last.",                  color: "bg-pink-500/20 text-pink-400" },
              { icon: Clock,  title: "Same-Day Appointments",         desc: "Walk in or book online and get treated the same day in most cases — no long waiting periods.",                    color: "bg-purple-500/20 text-purple-400" },
              { icon: Award,  title: "Award-Winning Dentists",        desc: "Our dentists are recognized by the IDA and international bodies for excellence in clinical dental practice.",    color: "bg-amber-500/20 text-amber-400" },
              { icon: Users,  title: "Patient-First Philosophy",      desc: "Every treatment plan is customized. We listen to your concerns and explain every step clearly.",                  color: "bg-blue-500/20 text-blue-400" }
            ].map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${color} mb-4`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCTORS ── */}
      <section className="section py-20">
        <div className="text-center mb-12">
          <span className="badge">Our Team</span>
          <h2 className="section-heading mt-3">Meet Our Expert Dentists</h2>
          <p className="section-sub mx-auto">All doctors are MDS qualified with 9+ years experience and trained at top institutions.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {doctors.map(({ name, spec, exp, img }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={img}
                  alt={name}
                  className="h-64 w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-5">
                <span className="badge text-xs">{spec}</span>
                <h3 className="mt-2 text-lg font-bold text-primary font-serif">{name}</h3>
                <p className="text-sm text-slate-500 mt-0.5">{exp}+ Years Experience</p>
                <Link to="/appointment" className="mt-4 block text-center rounded-full border-2 border-teal py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/doctors" className="btn-primary">Meet All Doctors</Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-soft py-20">
        <div className="section">
          <div className="text-center mb-12">
            <span className="badge">Patient Stories</span>
            <h2 className="section-heading mt-3">3 Lakh+ Happy Smiles</h2>
          </div>
          <div className="relative max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="card p-8 text-center"
              >
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                    <Star key={i} size={18} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-slate-600 text-base leading-relaxed italic mb-6">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <img
                  src={testimonials[currentTestimonial].avatar}
                  alt={testimonials[currentTestimonial].name}
                  className="h-14 w-14 rounded-full object-cover mx-auto mb-2 border-2 border-teal"
                />
                <p className="font-bold text-primary">{testimonials[currentTestimonial].name}</p>
                <p className="text-xs text-slate-400">{testimonials[currentTestimonial].city}</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-2 mt-5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`h-2 rounded-full transition-all ${i === currentTestimonial ? "w-8 bg-teal" : "w-2 bg-slate-300"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── APPOINTMENT CTA BAND ── */}
      <section className="bg-gradient-to-r from-teal to-primary py-16">
        <div className="section text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white">Ready to Transform Your Smile?</h2>
          <p className="mt-3 text-teal/80 max-w-lg mx-auto">
            Join over 10 lakh patients who trust DentalCare India. Get your free consultation today.
          </p>
          <Link to="/appointment" className="mt-8 inline-block btn-gold text-base px-8 py-4">
            Book Free Consultation — No Waiting
          </Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section py-20">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <span className="badge">FAQs</span>
            <h2 className="section-heading mt-3">Frequently Asked Questions</h2>
            <p className="section-sub">Have a question? We've answered the most common ones below. Still need help? Call us.</p>
            <Link to="/contact" className="mt-6 inline-block btn-primary">Ask a Question</Link>
          </div>
          <div className="card p-6">
            {faqs.map((faq) => <FAQItem key={faq.q} {...faq} />)}
          </div>
        </div>
      </section>
    </>
  );
}
