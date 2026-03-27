import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const quickLinks = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Doctors", "/doctors"],
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Book Appointment", "/appointment"]
];

const services = [
  ["Dental Implants", "/services"],
  ["Teeth Whitening", "/services"],
  ["Orthodontics / Braces", "/services"],
  ["Root Canal Treatment", "/services"],
  ["Smile Makeover", "/services"],
  ["Pediatric Dentistry", "/services"]
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-primary text-slate-300">
      {/* CTA band */}
      <div className="bg-gradient-to-r from-teal to-primary py-10">
        <div className="section flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white">Ready for Your Perfect Smile?</h3>
            <p className="mt-1 text-sm text-teal/80">Book a consultation and take the first step today.</p>
          </div>
          <Link to="/appointment" className="btn-gold shrink-0">
            Book Free Consultation
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="section py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand column */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-lg text-white font-bold">🦷</div>
            <div>
              <span className="block text-lg font-bold text-white font-serif leading-tight">DentalCare</span>
              <span className="block text-[10px] leading-tight text-teal font-semibold tracking-widest uppercase">India</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            India's trusted dental care network. Advanced technology, expert dentists, and safe clinic standards since 2008.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 hover:bg-teal hover:text-white transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map(([label, href]) => (
              <li key={href}>
                <Link to={href} className="text-sm text-slate-400 hover:text-teal transition-colors">
                  → {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-4 font-semibold text-white">Our Services</h4>
          <ul className="space-y-2">
            {services.map(([label, href]) => (
              <li key={label}>
                <Link to={href} className="text-sm text-slate-400 hover:text-teal transition-colors">
                  → {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 font-semibold text-white">Contact Us</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0 text-teal" />
              123 Dental Tower, Bandra West, Mumbai, Maharashtra 400050
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="shrink-0 text-teal" />
              <a href="tel:+919000000000" className="hover:text-teal transition-colors">+91 90000 00000</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="shrink-0 text-teal" />
              <a href="mailto:care@dentalcare.in" className="hover:text-teal transition-colors">care@dentalcare.in</a>
            </li>
          </ul>

          {/* Newsletter */}
          <div className="mt-5">
            <p className="mb-2 text-xs font-semibold text-white uppercase tracking-wider">Newsletter</p>
            <div className="flex overflow-hidden rounded-lg border border-white/10">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none"
              />
              <button className="bg-teal px-3 text-sm font-semibold text-white hover:bg-teal/80 transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-5">
        <div className="section flex flex-col items-center gap-2 text-center text-xs text-slate-500 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} DentalCare India. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-teal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-teal transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
