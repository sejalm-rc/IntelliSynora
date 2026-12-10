import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, conference } from "../data/conferenceData";
import Button from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled ? "border-slate-200 shadow-[0_6px_20px_rgba(21,36,61,0.08)]" : "border-transparent"
      }`}
    >
      <nav className="container-page flex h-[72px] items-center justify-between" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${conference.shortName} home`}>
          <img src="/logo.svg" alt="" className="h-10 w-10" />
          <span className="brand-text"><strong>{conference.name} <em>{conference.year}</em></strong><small>{conference.fullName}</small></span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative py-1 text-[14px] font-semibold transition-colors hover:text-primary
                 after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-teal after:transition-transform after:duration-300 hover:after:scale-x-100
                 ${isActive ? "text-primary after:scale-x-100" : "text-ink"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Button to="/registration">Register Now</Button>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-md border border-slate-200 xl:hidden"
        >
          <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5 bg-ink" />
          <motion.span animate={{ opacity: open ? 0 : 1 }} className="block h-0.5 w-5 bg-ink" />
          <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} className="block h-0.5 w-5 bg-ink" />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-200 bg-white xl:hidden"
          >
            <div className="container-page flex flex-col py-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `border-b border-slate-100 py-3 text-base font-semibold ${isActive ? "text-primary" : "text-ink"}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="py-4"><Button to="/registration" className="w-full">Register Now</Button></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
