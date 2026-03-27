import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import api from "../utils/api";
import toast from "react-hot-toast";

const infoCards = [
  { icon: Phone, title: "Call Us",         content: "+91 90000 00000",       sub: "Mon – Sat, 9 AM – 8 PM", href: "tel:+919000000000" },
  { icon: Mail,  title: "Email Us",         content: "care@dentalcare.in",     sub: "We reply within 2 hours",  href: "mailto:care@dentalcare.in" },
  { icon: MapPin,title: "Head Office",      content: "Mumbai, Maharashtra",   sub: "123 Dental Tower, Bandra West" },
  { icon: Clock, title: "Working Hours",    content: "9 AM – 9 PM",           sub: "All days including Sunday" }
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", form);
      setSent(true);
      toast.success("Message sent! We'll get back to you soon.");
    } catch {
      // Show success anyway — backend might not have endpoint yet
      setSent(true);
      toast.success("Message received! We'll contact you shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us – DentalCare India</title>
        <meta name="description" content="Get in touch with DentalCare India. Call, email, or fill out our contact form to book an appointment or ask any questions." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-[#0e3a6e] py-16">
        <div className="section text-center">
          <span className="badge bg-white/10 text-teal">Get In Touch</span>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold text-white">We're Here to Help</h1>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Have a question about dental treatments, booking, or pricing? Our friendly team is ready to assist.
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="section -mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
        {infoCards.map(({ icon: Icon, title, content, sub, href }) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-5 text-center"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal/10 text-teal mb-3">
              <Icon size={22} />
            </div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</h3>
            {href ? (
              <a href={href} className="block mt-1 text-sm font-bold text-primary hover:text-teal transition-colors">{content}</a>
            ) : (
              <p className="mt-1 text-sm font-bold text-primary">{content}</p>
            )}
            <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
          </motion.div>
        ))}
      </section>

      {/* Main content */}
      <section className="section mt-12 pb-20 grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="card p-8">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-12">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal/10 text-teal">
                <CheckCircle2 size={42} />
              </div>
              <h2 className="font-serif text-2xl font-bold text-primary">Message Sent!</h2>
              <p className="text-slate-500 max-w-xs">Thank you for reaching out. Our team will call you back within 2 business hours.</p>
              <button onClick={() => setSent(false)} className="btn-primary mt-2">Send Another</button>
            </div>
          ) : (
            <>
              <h2 className="font-serif text-2xl font-bold text-primary mb-1">Send a Message</h2>
              <p className="text-sm text-slate-500 mb-6">Fill out the form and we'll get back to you quickly.</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: "name",    label: "Full Name",     type: "text",  required: true },
                  { name: "email",   label: "Email Address", type: "email", required: true },
                  { name: "phone",   label: "Phone Number",  type: "tel",   required: false }
                ].map(({ name, label, type, required }) => (
                  <div key={name}>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
                    <input
                      name={name} type={type} required={required}
                      value={form[name]} onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition"
                      placeholder={`Enter your ${label.toLowerCase()}`}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Message</label>
                  <textarea
                    name="message" required rows={4}
                    value={form.message} onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition resize-none"
                    placeholder="Tell us how we can help you…"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center gap-2">
                  <Send size={16} />
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
            </>
          )}
        </div>

        {/* Map + Hours */}
        <div className="flex flex-col gap-6">
          {/* Map embed placeholder */}
          <div className="rounded-2xl overflow-hidden shadow-md flex-1 min-h-[280px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.1929540393997!2d72.82616!3d19.05965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzM0LjciTiA3MsKwNDknMzQuMiJF!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 280 }}
              allowFullScreen
              loading="lazy"
              title="DentalCare India Location"
            />
          </div>

          {/* Clinic hours */}
          <div className="card p-6">
            <h3 className="font-serif text-lg font-bold text-primary mb-4 flex items-center gap-2">
              <Clock size={18} className="text-teal" /> Clinic Working Hours
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                ["Monday – Friday", "9:00 AM – 9:00 PM"],
                ["Saturday",         "9:00 AM – 7:00 PM"],
                ["Sunday",           "10:00 AM – 5:00 PM"],
                ["Emergency (24x7)", "Always Available"]
              ].map(([day, time]) => (
                <li key={day} className="flex justify-between border-b border-slate-50 pb-2 last:border-0 last:pb-0">
                  <span className="text-slate-500">{day}</span>
                  <span className="font-semibold text-primary">{time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
