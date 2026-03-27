import { Helmet } from "react-helmet-async";
import AppointmentForm from "../components/AppointmentForm";
import { motion } from "framer-motion";
import { CheckCircle2, Phone } from "lucide-react";

const perks = [
  "Free first consultation worth ₹500",
  "Same-day appointments available",
  "No waiting — book your slot now",
  "EMI options for all major treatments"
];

export default function Appointment() {
  return (
    <>
      <Helmet>
        <title>Book Appointment – DentalCare India</title>
        <meta name="description" content="Book your dental appointment online at DentalCare India. Free consultation, same-day slots available across 600+ clinics." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-16">
        <div className="section text-center">
          <span className="badge bg-white/10 text-teal">Book Online</span>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-white">Book Your Appointment</h1>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">Get your smile fixed by India's best dentists. Select a clinic, choose a time, and we'll handle the rest.</p>
        </div>
      </section>

      <section className="section py-14 grid md:grid-cols-2 gap-12 items-start">
        {/* Left — perks */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="card p-8">
            <h2 className="font-serif text-2xl font-bold text-primary mb-4">Why Book With Us?</h2>
            <ul className="space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-slate-600">
                  <CheckCircle2 size={18} className="text-teal shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
              <Phone size={22} />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Prefer to call?</p>
              <a href="tel:+919000000000" className="text-lg font-bold text-primary hover:text-teal transition-colors">+91 90000 00000</a>
              <p className="text-xs text-slate-400 mt-0.5">Mon – Sun, 9 AM – 9 PM</p>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=320&fit=crop"
            alt="Dental clinic"
            className="rounded-2xl shadow-md w-full object-cover h-48"
          />
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="card p-8"
        >
          <h2 className="font-serif text-2xl font-bold text-primary mb-1">Appointment Details</h2>
          <p className="text-sm text-slate-500 mb-6">Fill in your details below and we'll confirm your slot via SMS & email.</p>
          <AppointmentForm />
        </motion.div>
      </section>
    </>
  );
}
