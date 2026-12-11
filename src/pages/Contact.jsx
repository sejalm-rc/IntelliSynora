// import { useState } from 'react';
// import { Mail, Phone, MapPin, MessageCircle, Link2, FileText, CalendarDays, UserPlus } from 'lucide-react';
// import { Hero, Section, Intro, CTA, Action } from '../components/Design';
// import { conference } from '../data/conferenceData';
// export default function Contact(){const [checked,setChecked]=useState(false);return <><Hero image="contact" title="Contact Us" eyebrow="GET IN TOUCH"/><Section><Intro icon={MessageCircle} title="Contact Us">Have a question, need assistance or want to collaborate for {conference.shortName}? We are here to help you.</Intro></Section><Section><div className="two-panels contact-layout"><div><h2>Get in Touch</h2><p>Contact the secretariat for author guidelines, submission status, reviewer feedback, registration and confirmed journal publication details.</p><div className="steps">{[{icon:Mail,title:'Email',text:conference.email},{icon:Phone,title:'Phone / WhatsApp',text:conference.phone},{icon:MapPin,title:'Conference Secretariat',text:conference.address}].map(({icon:Icon,title,text})=><div key={title}><Icon/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div><div><h2>Send Us a Message</h2><form className="design-form plain" onSubmit={e=>{e.preventDefault();setChecked(true)}} onChange={()=>setChecked(false)}><div className="form-grid"><label>Full Name *<input required name="name"/></label><label>Email Address *<input required type="email" name="email"/></label></div><label>Affiliation / Organization<input name="affiliation"/></label><label>Subject<input required name="subject"/></label><label>Your Message *<textarea required minLength={10} rows={5} name="message"/></label><button className="action" type="submit">Validate Message</button><p className="muted">Form preview; email delivery is not connected.</p>{checked&&<p role="status">Message validated locally. No message has been sent.</p>}</form></div></div></Section><Section title="Useful Links"><div className="tiles three">{[{icon:FileText,title:'Call for Papers',to:'/call-for-papers'},{icon:UserPlus,title:'Registration',to:'/registration'},{icon:CalendarDays,title:'Important Dates',to:'/call-for-papers'}].map(({icon:Icon,title,to})=><div className="design-tile" key={title}><Icon className="tile-icon" size={32}/><Action to={to} outline>{title}</Action></div>)}</div></Section><CTA title={`Stay Connected with ${conference.shortName}`} secondary="Call for Papers" secondaryTo="/call-for-papers"/></>}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Home,
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Send,
  Link2,
  FileText,
  UserPlus,
  CalendarDays,
  ArrowRight,
  Bell,
} from "lucide-react";

import contactBg from "../assets/images/contact-bg.png";
import ctaBg from "../assets/images/about-cta.png";

export default function Contact() {
  const email = "";

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const inputStyle =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm md:text-base text-[#080D45] placeholder:text-[#080D45] outline-none transition-all duration-300 focus:border-[#008477] focus:ring-2 focus:ring-teal-100";

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);

    const subject = data.get("subject") || "Conference Enquiry";

    const body = `
Name: ${data.get("name")}
Email: ${data.get("email")}
Affiliation: ${data.get("affiliation")}

Message:
${data.get("message")}
    `;

    if (!email) { window.alert("Conference email is not yet confirmed. Please use the listed phone contact."); return; }
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="overflow-hidden bg-white text-[#080D45]">
      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[210px] items-center overflow-hidden
  bg-[#F5F9FA] sm:min-h-[250px] lg:min-h-[300px]"
      >
        {/* Background Image */}

        <div
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: `url(${contactBg})`,
            backgroundSize: "100% 100%",
            backgroundPosition: "center top",
          }}
        />

        {/* Mobile Overlay */}

        <div
          className="absolute inset-0 bg-gradient-to-r
    from-white/95 via-white/70 to-transparent sm:hidden"
        />

        {/* Hero Content */}

        <div
          className="relative z-10 mx-auto w-full
    max-w-[1280px] px-5 sm:px-8 lg:px-12"
        >
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p
              className="mb-2 text-[13px] font-bold
        uppercase tracking-[4px] sm:text-[15px]"
            >
              Get in Touch
            </p>

            <h1
              className="font-serif text-[32px]
        font-bold leading-tight text-[#080D35]
        sm:text-[36px] lg:text-[40px]"
            >
              Contact Us
            </h1>

            <div
              className="mt-4 h-[4px] w-[70px]
        bg-gradient-to-r from-[#FFB800]
        to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* BREADCRUMB */}

      <section className="bg-gradient-to-r from-white to-[#edf9fa]">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-6 py-3 text-sm md:px-10 lg:px-14">
          <Link
            to="/"
            className="flex items-center gap-2 transition-colors hover:text-[#008477]"
          >
            <Home size={19} className="text-[#006D67]" />
            Home
          </Link>

          <ChevronRight size={15} className="text-[#008477]" />

          <span className="font-semibold">Contact</span>
        </div>
      </section>

      {/* CONTACT INTRODUCTION */}

      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-10 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col overflow-hidden rounded-[26px] border border-teal-100 bg-gradient-to-r from-white to-[#E2F3F2] md:flex-row md:items-center"
        >
          <div className="flex items-center md:self-stretch">
            <div className="flex min-h-[105px] w-[135px] shrink-0 items-center justify-center rounded-br-[65px] rounded-tr-[35px] border-r-[10px] border-[#FFD04D] bg-gradient-to-br from-[#009C99] to-[#00434B] md:w-[175px]">
              <MessageCircle
                size={55}
                strokeWidth={1.6}
                className="text-white"
              />
            </div>

            <h2 className="px-5 font-serif text-2xl font-bold md:px-7 lg:text-3xl">
              Contact Us
            </h2>
          </div>

          <div className="m-5 hidden h-14 w-[2px] shrink-0 bg-[#FFB000] md:block" />

          <p className="px-6 pb-6 pt-4 text-sm leading-relaxed md:flex-1 md:py-5 md:pr-8 md:text-base">
            Contact the IntelliSynora 2027 secretariat for manuscript submissions, peer review, journal publication enquiries and conference participation.
          </p>
        </motion.div>
      </section>

      {/* CONTACT DETAILS AND MESSAGE FORM */}

      <section className="mx-auto max-w-7xl px-5 py-12 md:px-10 md:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* LEFT SIDE - CONTACT DETAILS */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:border-r lg:border-slate-200 lg:pr-8"
          >
            <h2 className="border-l-[3px] border-[#FFAE00] pl-5 font-serif text-3xl font-bold lg:text-4xl">
              Get in Touch
            </h2>

            <p className="mb-8 mt-5 pl-1 text-base leading-relaxed md:pl-6">
              Contact the secretariat for author guidelines, submission status, reviewer feedback, registration and confirmed journal publication details.
            </p>

            {/* EMAIL */}

            <div className="group mb-6 flex items-start gap-5">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-[#FCF6E8] text-[#00796D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#00796D] group-hover:text-white">
                <Mail size={35} strokeWidth={1.8} />
              </div>

              <div className="pt-1">
                <h3 className="mb-1 font-serif text-xl font-bold">Email</h3>

                <a
                  href={email ? `mailto:${email}` : undefined}
                  className="break-all text-sm transition-colors hover:text-[#008477] md:text-base"
                >
                  {email || "To be announced"}
                </a>
              </div>
            </div>

            {/* PHONE AND WHATSAPP */}

            <div className="group mb-6 flex items-start gap-5">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-[#FCF6E8] text-[#00796D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#00796D] group-hover:text-white">
                <Phone size={34} strokeWidth={1.8} />
              </div>

              <div className="pt-1">
                <h3 className="mb-1 font-serif text-xl font-bold">
                  Phone / WhatsApp
                </h3>

                <a
                  href="https://wa.me/918830628242"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base transition-colors hover:text-[#008477]"
                >
                  +91 8830628242
                </a>
              </div>
            </div>

            {/* CONFERENCE SECRETARIAT */}

            <div className="group flex items-start gap-5">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-[#FCF6E8] text-[#00796D] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#00796D] group-hover:text-white">
                <MapPin size={36} strokeWidth={1.8} />
              </div>

              <div className="pt-1">
                <h3 className="mb-1 font-serif text-xl font-bold">
                  Conference Secretariat
                </h3>

                <p className="text-sm leading-relaxed md:text-base">
                  IntelliSynora 2027
                  <br />
                  Researcher Connect Innovation and Impact Pvt. Ltd., Nagpur,
                  India
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - MESSAGE FORM */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <h2 className="mb-7 border-l-[3px] border-[#FFAE00] pl-5 font-serif text-3xl font-bold lg:text-4xl">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  required
                  className={inputStyle}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  required
                  className={inputStyle}
                />
              </div>

              <input
                type="text"
                name="affiliation"
                placeholder="Affiliation / Organization"
                aria-label="Affiliation or Organization"
                className={inputStyle}
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                aria-label="Subject"
                className={inputStyle}
              />

              <textarea
                name="message"
                placeholder="Your Message *"
                aria-label="Your Message"
                rows={6}
                required
                className={`${inputStyle} min-h-[150px] resize-y`}
              />

              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#008D87] to-[#005B58] px-8 py-3 font-semibold text-white shadow-sm transition-all duration-300 hover:shadow-lg sm:w-auto"
              >
                <Send size={21} />
                Submit Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* USEFUL LINKS */}

      <section className="mx-auto max-w-7xl px-5 pb-12 md:px-10 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 rounded-[24px] bg-gradient-to-r from-[#EAF6F5] via-[#FAFAF8] to-[#FCF4E5] p-5 lg:flex-row lg:items-center"
        >
          {/* USEFUL LINKS HEADING */}

          <div className="flex shrink-0 items-center gap-5 lg:border-r-2 lg:border-[#FFB000] lg:pr-7">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#009D97] to-[#004A4E] text-white">
              <Link2 size={33} />
            </div>

            <h2 className="font-serif text-2xl font-bold lg:text-3xl">
              Useful Links
            </h2>
          </div>

          {/* LINK CARDS */}

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: "Call for Papers",
                icon: FileText,
                link: "/call-for-papers",
              },
              {
                title: "Registration",
                icon: UserPlus,
                link: "/registration",
              },
              {
                title: "Important Dates",
                icon: CalendarDays,
                link: "/#important-dates",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={item.link}
                  className="group relative flex h-full min-h-[135px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white bg-white/80 px-3 py-4 text-center shadow-sm transition-all duration-300 hover:shadow-md"
                >
                  {/* Bottom curved decoration */}

                  <div className="absolute -bottom-12 -right-8 h-20 w-44 -rotate-12 rounded-[50%] bg-gradient-to-r from-[#D7F7F1] to-[#77DCD0]" />

                  <item.icon
                    size={38}
                    strokeWidth={1.8}
                    className="relative z-10 mb-2 text-[#00796D] transition-transform duration-300 group-hover:scale-110"
                  />

                  <h3 className="relative z-10 font-serif text-lg font-bold">
                    {item.title}
                  </h3>

                  <ArrowRight
                    size={20}
                    className="relative z-10 mt-2 transition-transform duration-300 group-hover:translate-x-2"
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA SECTION */}

      <section
        className="relative overflow-hidden bg-[#005B60] bg-no-repeat px-5 py-12 text-center text-white md:py-14"
        style={{
          backgroundImage: `url(${ctaBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#004C52]/20" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-5xl"
        >

          <h2 className="font-serif text-3xl font-bold leading-tight md:text-4xl text-white">

            Stay Connected with{" "}
            <span className="text-[#FFD34F]">IntelliSynora 2027</span>
          </h2>

          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-white md:text-base">
            Request updates on submission deadlines, peer review, journal partners and conference announcements.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/registration"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFF0A4] to-[#FFC329] px-8 py-3 font-semibold text-[#080D45] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-auto"
            >
              Register Now
              <ArrowRight size={19} />
            </Link>

            <a
              href={email ? `mailto:${email}?subject=${encodeURIComponent("Subscribe for Conference Updates")}` : undefined}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white bg-transparent px-7 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#005B60] sm:w-auto"
            >
              <Bell size={20} />
              Subscribe for Updates
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
