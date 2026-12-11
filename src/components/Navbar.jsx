
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, conference } from "../data/conferenceData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
          : "border-slate-100 bg-white"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-8 2xl:px-12 ${
          scrolled ? "h-[72px]" : "h-[84px]"
        }`}
      >
        {/* Conference Logo */}
        <Link
          to="/"
          className="group flex min-w-0 shrink items-center gap-3"
          aria-label={`${conference.shortName} home`}
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-teal shadow-md sm:h-12 sm:w-12"
          >
            <motion.svg
              viewBox="0 0 48 48"
              fill="none"
              className="h-8 w-8"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M24 5L40 14V34L24 43L8 34V14L24 5Z"
                stroke="white"
                strokeWidth="1.8"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5 }}
              />

              <path
                d="M24 5V24M8 14L24 24L40 14M24 24V43M8 34L24 24L40 34"
                stroke="white"
                strokeWidth="1.5"
                opacity="0.8"
              />

              {[ [24, 5], [40, 14], [40, 34], [24, 43],
                 [8, 34], [8, 14], [24, 24] ].map(
                ([cx, cy], index) => (
                  <motion.circle
                    key={index}
                    cx={cx}
                    cy={cy}
                    r={index === 6 ? 4 : 2.7}
                    fill="white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  />
                )
              )}
            </motion.svg>
          </motion.div>

          <div className="min-w-0">
            <h1 className="whitespace-nowrap text-[17px] font-extrabold leading-tight tracking-tight text-ink sm:text-[21px]">
              {conference.name}{" "}
              <span className="text-teal">
                {conference.year}
              </span>
            </h1>

            <p className="mt-1 hidden max-w-[260px] truncate text-[10px] font-medium text-slate-500 sm:block">
              {conference.fullName}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden shrink-0 items-center gap-4 xl:flex 2xl:gap-6">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.to}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.15 + index * 0.07,
              }}
            >
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `group relative block whitespace-nowrap py-3 text-[13px] font-semibold transition-colors duration-300 2xl:text-[14px] ${
                    isActive
                      ? "text-primary"
                      : "text-ink hover:text-primary"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}

                    {isActive ? (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-primary to-teal"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    ) : (
                      <span className="absolute bottom-0 left-0 h-[3px] w-0 rounded-full bg-teal transition-all duration-300 group-hover:w-full" />
                    )}
                  </>
                )}
              </NavLink>
            </motion.div>
          ))}

          {/* Register Button */}
          <motion.div
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/registration"
              className="group relative flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-lg bg-gradient-to-r from-primary to-teal px-5 py-3 text-[13px] font-semibold text-white shadow-md transition-shadow duration-300 hover:shadow-lg"
            >
              <span className="relative z-10">
                Register Now
              </span>
<svg
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M5 12H19M12 5L19 12L12 19"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-full" />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Hamburger Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] rounded-xl border border-slate-200 bg-slate-50 transition-colors hover:border-teal hover:bg-white xl:hidden"
        >
          <motion.span
            animate={
              open
                ? { rotate: 45, y: 7 }
                : { rotate: 0, y: 0 }
            }
            className="block h-[2px] w-5 rounded-full bg-ink"
          />

          <motion.span
            animate={{
              opacity: open ? 0 : 1,
              x: open ? -10 : 0,
            }}
            className="block h-[2px] w-5 rounded-full bg-ink"
          />

          <motion.span
            animate={
              open
                ? { rotate: -45, y: -7 }
                : { rotate: 0, y: 0 }
            }
            className="block h-[2px] w-5 rounded-full bg-ink"
          />
        </motion.button>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white shadow-xl xl:hidden"
          >
            <div className="mx-auto max-h-[calc(100dvh-84px)] max-w-7xl overflow-y-auto px-4 py-4 sm:px-6">

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.055,
                    duration: 0.25,
                  }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `mb-1 flex items-center justify-between rounded-lg px-4 py-3.5 text-[15px] font-semibold transition-all duration-300 ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-ink hover:bg-slate-50 hover:text-primary"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.label}</span>

                        {isActive && (
                          <motion.span
                            layoutId="mobileActive"
                            className="h-2 w-2 rounded-full bg-teal"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 border-t border-slate-100 pt-4"
              >
                <Link
                  to="/registration"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-primary to-teal px-6 py-4 font-semibold text-white shadow-md"
                >
                  Register Now

                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M5 12H19M12 5L19 12L12 19"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
