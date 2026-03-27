import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const nav = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Doctors", "/doctors"],
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur shadow-lg" : "bg-white border-b border-slate-100"}`}>
      {/* Announcement bar */}
      <div className="bg-gradient-to-r from-primary to-teal py-1.5 text-center text-xs font-medium text-white">
        🦷 Limited Offer: Free Dental Consultation worth ₹500 — Book Today!
        <a href="/appointment" className="ml-2 underline underline-offset-2 hover:no-underline">Book Now →</a>
      </div>

      <div className="section flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal to-primary text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
            🦷
          </div>
          <div>
            <span className="block text-lg font-bold leading-tight text-primary font-serif">DentalCare</span>
            <span className="block text-[10px] leading-tight text-teal font-semibold tracking-widest uppercase">India</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                  isActive ? "text-teal bg-teal/10" : "text-slate-700 hover:text-primary hover:bg-slate-50"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a href="tel:+919000000000" className="flex items-center gap-1.5 text-sm text-primary font-medium hover:text-teal transition-colors">
            <Phone size={15} />
            +91 90000 00000
          </a>
          <Link to="/appointment" className="btn-primary text-sm px-5 py-2.5">
            Book Appointment
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="section py-4 flex flex-col gap-1">
              {nav.map(([label, href]) => (
                <NavLink
                  key={href}
                  to={href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-2.5 text-sm font-medium ${
                      isActive ? "bg-teal/10 text-teal" : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-slate-100 pt-3">
                <Link to="/appointment" onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
