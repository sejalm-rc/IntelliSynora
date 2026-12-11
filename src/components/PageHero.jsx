import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { staggerContainer, staggerItem } from "./FadeUp";

// Top banner for inner pages: breadcrumbs, title, short text and optional buttons.
export default function PageHero({ title, text, children }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-blueprint">
      {/* Floating decoration */}
      <svg className="float-slow absolute -right-10 top-6 hidden h-56 w-56 opacity-60 md:block" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <g stroke="#2859C5" strokeOpacity=".35" strokeWidth="1.5">
          <path d="M30 150L90 60L160 110L120 30M90 60L120 30M30 150L160 110" />
        </g>
        <g fill="#fff" stroke="#2859C5" strokeWidth="2.5">
          <circle cx="30" cy="150" r="8" /><circle cx="90" cy="60" r="8" /><circle cx="160" cy="110" r="8" /><circle cx="120" cy="30" r="8" />
        </g>
        <circle cx="90" cy="60" r="3.5" fill="#0D9488" />
      </svg>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="container-page relative py-14 md:py-20"
      >
        <motion.nav variants={staggerItem} aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-slate-500">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li aria-current="page" className="font-semibold text-ink">{title}</li>
          </ol>
        </motion.nav>
        <motion.h1 variants={staggerItem} className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          {title}
        </motion.h1>
        {text && (
          <motion.p variants={staggerItem} className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            {text}
          </motion.p>
        )}
        {children && <motion.div variants={staggerItem} className="mt-7 flex flex-wrap gap-3">{children}</motion.div>}
      </motion.div>
    </section>
  );
}
