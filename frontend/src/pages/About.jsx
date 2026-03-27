import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Shield, Heart, Users, Clock, CheckCircle2 } from "lucide-react";

const milestones = [
  { year: "2000", event: "Founded in Mumbai with a single clinic and a vision for affordable dental care." },
  { year: "2008", event: "Expanded to 50 clinics across 10 Indian cities." },
  { year: "2015", event: "Became India's largest dental chain with 300+ clinics and NABH accreditation." },
  { year: "2020", event: "Launched digital smile design & same-day implant service across metros." },
  { year: "2024", event: "600+ clinics, 700+ specialist doctors, 26 cities — growing every day." }
];

const values = [
  { icon: Heart,  title: "Compassion",  desc: "Every patient is treated with empathy and genuine care from start to finish." },
  { icon: Shield, title: "Integrity",   desc: "Transparent treatment plans with no hidden costs or unnecessary procedures." },
  { icon: Award,  title: "Excellence",  desc: "We continuously train our team with the latest global dental research." },
  { icon: Users,  title: "Community",   desc: "Free dental camps and school programs reaching underserved communities." }
];

const awards = [
  "Best Dental Chain – India Health Awards 2023",
  "NABH Accreditation – All Clinics",
  "ISO 9001:2015 Certified",
  "IDA Partner Clinic Network",
  "Best Patient Experience – Smile Design Awards 2022",
  "Top Brand in Healthcare – BW Businessworld 2023"
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us – DentalCare India</title>
        <meta name="description" content="Learn about DentalCare India's 25-year journey, our mission, values, and dedicated team of specialist dentists across 600+ clinics." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-20">
        <div className="section grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="badge bg-white/10 text-teal">Our Story</span>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-white leading-tight">
              25 Years of <br />Transforming Smiles
            </h1>
            <p className="mt-4 text-slate-400 max-w-md leading-relaxed">
              Since 2000, DentalCare India has been on a mission to make world-class dental care accessible, affordable, and anxiety-free for every Indian.
            </p>
            <Link to="/appointment" className="mt-6 inline-block btn-gold">Book a Consultation</Link>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="hidden md:block"
          >
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=420&fit=crop"
              alt="Our clinic"
              className="rounded-3xl shadow-2xl w-full object-cover max-h-80"
            />
          </motion.div>
        </div>
      </section>

      {/* Quick stats */}
      <div className="bg-white border-b py-6">
        <div className="section flex flex-wrap justify-center gap-10 text-center">
          {[
            { icon: Users, val: "600+", label: "Clinics" },
            { icon: Award, val: "700+", label: "Specialist Doctors" },
            { icon: Heart, val: "10L+", label: "Happy Patients" },
            { icon: Clock, val: "25+",  label: "Years of Trust" }
          ].map(({ icon: Icon, val, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <Icon size={22} className="text-teal" />
              <p className="text-2xl font-bold text-primary font-serif">{val}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="section py-20 grid md:grid-cols-2 gap-10">
        <div className="card p-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal mb-4">
            <Heart size={24} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary mb-3">Our Mission</h2>
          <p className="text-slate-500 leading-relaxed">To provide accessible, world-class dental care to every Indian — with compassion, transparency, and the most advanced technology — regardless of geography or income level.</p>
        </div>
        <div className="card p-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold mb-4">
            <Award size={24} />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary mb-3">Our Vision</h2>
          <p className="text-slate-500 leading-relaxed">To become India's most trusted dental brand by 2030, covering every tier-2 and tier-3 city with specialist dental care and preventive awareness programs.</p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-soft py-16">
        <div className="section">
          <div className="text-center mb-10">
            <span className="badge">What We Stand For</span>
            <h2 className="section-heading mt-3">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-teal mb-4">
                  <Icon size={26} />
                </div>
                <h3 className="font-bold text-primary text-lg mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section py-20">
        <div className="text-center mb-12">
          <span className="badge">Our Journey</span>
          <h2 className="section-heading mt-3">Milestones Through the Years</h2>
        </div>
        <div className="relative border-l-2 border-teal/30 ml-4 md:ml-auto md:max-w-2xl md:mx-auto">
          {milestones.map(({ year, event }, i) => (
            <motion.div
              key={year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative mb-8 pl-8"
            >
              <div className="absolute -left-3 top-1 h-6 w-6 rounded-full bg-teal flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-white" />
              </div>
              <span className="text-xs font-bold text-teal uppercase tracking-widest">{year}</span>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{event}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-16">
        <div className="section">
          <div className="text-center mb-10">
            <span className="badge bg-white/10 text-teal">Recognition</span>
            <h2 className="font-serif text-3xl font-bold text-white mt-3">Awards & Certifications</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {awards.map((award) => (
              <div key={award} className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
                <CheckCircle2 size={18} className="text-teal shrink-0 mt-0.5" />
                <p className="text-sm text-slate-300">{award}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
