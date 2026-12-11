// import { useState } from 'react';
// import { Ticket, CheckCircle, ClipboardList, CreditCard, Mail, Info } from 'lucide-react';
// import { Hero, Section, Intro, CTA } from '../components/Design';
// import { conference } from '../data/conferenceData';
// const cats=['Students (UG/PG/PhD)','Academicians / Researchers','Industry Professionals','International Participants'];
// export default function Registration(){const [checked,setChecked]=useState(false);return <><Hero image="registration" title="Registration"/><Section><Intro icon={Ticket} title="Registration">Secure your participation at {conference.shortName} and join a global forum for research, innovation and collaboration in Artificial Intelligence and Machine Learning.</Intro></Section><Section title="Registration Categories"><div className="table-scroll"><table className="fee-table"><thead><tr>{['Category','Early Bird','Regular','On-Spot'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{cats.map(c=><tr key={c}><th>{c}</th>{[1,2,3].map(n=><td key={n}>To Be Announced</td>)}</tr>)}</tbody></table></div></Section><Section><div className="two-panels"><div><h2>What’s Included?</h2><p className="muted">Proposed inclusions, subject to confirmation.</p><div className="steps">{['Conference sessions','Participation certificate','Conference materials','Networking opportunities'].map(t=><div key={t}><CheckCircle size={22}/><span>{t}</span></div>)}</div></div><div><h2>How to Register?</h2><div className="steps">{[{icon:ClipboardList,title:'Fill the Registration Form'},{icon:CreditCard,title:'Complete Payment when available'},{icon:Mail,title:'Receive Confirmation'}].map(({icon:Icon,title})=><div key={title}><Icon/><strong>{title}</strong></div>)}</div></div></div></Section><Section><Intro icon={Info} title="Important Note">Registration fees, deadlines, payment procedures and refund policies will be announced once confirmed.</Intro></Section><Section title="Registration Form"><form className="design-form" onSubmit={e=>{e.preventDefault();setChecked(true)}} onChange={()=>setChecked(false)}><div className="form-grid"><label>Full Name *<input required name="name"/></label><label>Email *<input required type="email" name="email"/></label><label>Institution *<input required name="institution"/></label><label>Country *<input required name="country"/></label><label>Category *<select required defaultValue=""><option value="">Select category</option>{cats.map(c=><option key={c}>{c}</option>)}</select></label><label>Participation Mode *<select required defaultValue=""><option value="">Select mode</option><option>In-person</option><option>Online</option></select></label></div><p className="muted">Preview form only. Online registration and payment are not connected.</p><button className="action" type="submit">Validate Registration</button>{checked&&<p role="status">Details validated locally. No registration or payment has been recorded.</p>}</form></Section><CTA title={`Register for ${conference.shortName}`} secondary="Contact Us" secondaryTo="/contact"/></>}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ChevronRight,
  Ticket,
  Users,
  Tag,
  CalendarDays,
  Zap,
  GraduationCap,
  BriefcaseBusiness,
  Globe,
  CheckCircle2,
  FilePenLine,
  CreditCard,
  Mail,
  ArrowRight,
} from "lucide-react";

import registerBg from "../assets/images/register-bg.png";
import ctaBg from "../assets/images/about-cta.png";
export default function Registration() {
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const fees = [
    {
      icon: GraduationCap,
      category: "Students (UG/PG/PhD)",
      early: "₹ 3,000",
      regular: "₹ 3,500",
      spot: "₹ 4,000",
    },
    {
      icon: Users,
      category: "Academicians / Researchers",
      early: "₹ 5,000",
      regular: "₹ 6,000",
      spot: "₹ 7,000",
    },
    {
      icon: BriefcaseBusiness,
      category: "Industry Professionals",
      early: "₹ 7,000",
      regular: "₹ 8,000",
      spot: "₹ 9,000",
    },
    {
      icon: Globe,
      category: "International Participants",
      early: "USD 150",
      regular: "USD 175",
      spot: "USD 200",
    },
  ];

  const benefits = [
    "Access to all conference sessions",
    "Conference kit and e-certificate",
    "Conference research materials (subject to confirmation)",
    "Networking and collaboration opportunities",
    "On-site facilities, subject to confirmed format",
  ];

  const steps = [
    {
      icon: FilePenLine,
      title: "Fill the Registration Form",
    },
    {
      icon: CreditCard,
      title: "Complete the Payment",
    },
    {
      icon: Mail,
      title: "Receive Confirmation via Email",
    },
  ];

  const notes = [
    "Registration is mandatory for all authors and attendees.",
    "At least one author must register for each accepted paper.",
    "Confirm the applicable refund policy before payment.",
    "Journal publication charges, if applicable, are separate and will be disclosed before commitment. Registration does not guarantee publication.",
  ];

  return (
    <main className="bg-white text-[#080D35] overflow-hidden">
      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[210px] items-center overflow-hidden
  bg-[#F5F9FA] sm:min-h-[250px] lg:min-h-[300px]"
      >
        {/* Background Image */}

        <div
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: `url(${registerBg})`,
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
              Conference
            </p>

            <h1
              className="font-serif text-[32px]
        font-bold leading-tight text-[#080D35]
        sm:text-[36px] lg:text-[40px]"
            >
              Registration
            </h1>

            <div
              className="mt-4 h-[4px] w-[70px]
        bg-gradient-to-r from-[#FFB800]
        to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= BREADCRUMB ================= */}

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-4">
        <div className="flex items-center gap-3 text-sm">
          <Link
            to="/"
            className="flex items-center gap-2 hover:text-[#008577] transition-colors"
          >
            <Home size={18} className="text-[#006D69]" />
            Home
          </Link>

          <ChevronRight size={15} className="text-[#008577]" />

          <span className="font-semibold">Registration</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ================= REGISTRATION INTRO ================= */}

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-4 mb-9 rounded-[26px] overflow-hidden border border-[#DDEEEF] bg-gradient-to-r from-white to-[#E3F4F3] shadow-sm"
        >
          <div className="flex flex-col md:flex-row items-center">
            {/* Ticket Icon */}

            <div className="relative w-full md:w-[165px] lg:w-[190px] shrink-0 self-stretch flex items-center justify-center bg-gradient-to-br from-[#008F90] to-[#003D48] md:rounded-r-[70px] md:border-r-[10px] border-[#FFD05A] py-6">
              <Ticket size={58} strokeWidth={1.5} className="text-white" />
            </div>

            {/* Heading */}

            <div className="px-6 pt-5 md:py-8 shrink-0">
              <h2 className="font-serif text-2xl lg:text-3xl font-bold">
                Registration
              </h2>
            </div>

            {/* Description */}

            <div className="mx-5 mb-5 md:my-5 md:ml-0 md:border-l-2 border-[#FFB000] md:pl-7 pr-5 text-center md:text-left">
              <p className="text-sm lg:text-base leading-relaxed">
                Register to present accepted AIML research or attend technical sessions and scholarly discussions. Author registration follows the conference acceptance decision.
              </p>
            </div>
          </div>
        </motion.section>

        {/* ================= REGISTRATION CATEGORIES ================= */}

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          {/* Section Heading */}

          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6">
            <div className="hidden sm:block h-[2px] w-24 bg-gradient-to-r from-transparent to-[#FFAA00]" />

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-center">
              Registration Categories
            </h2>

            <div className="hidden sm:block h-[2px] w-24 bg-gradient-to-l from-transparent to-[#FFAA00]" />
          </div>

          {/* Fee Table */}

          <div className="rounded-[20px] border border-[#DCE8EB] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-sm lg:text-base">
                <thead className="bg-gradient-to-b from-[#00898B] to-[#005258] text-white">
                  <tr>
                    <th
                      scope="col"
                      className="text-left px-6 py-5 border-r border-white/30"
                    >
                      <div className="flex items-center gap-3">
                        <Users size={28} />

                        <span className="text-lg font-bold">Category</span>
                      </div>
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-4 border-r border-white/30"
                    >
                      <div className="flex items-center justify-center gap-3">
                        <Tag size={27} />

                        <div className="text-left">
                          <p className="text-lg font-bold">Early Bird</p>

                          <p className="text-xs font-normal">
                            (Upto 15 Feb 2027)
                          </p>
                        </div>
                      </div>
                    </th>

                    <th
                      scope="col"
                      className="px-4 py-4 border-r border-white/30"
                    >
                      <div className="flex items-center justify-center gap-3">
                        <CalendarDays size={27} />

                        <div className="text-left">
                          <p className="text-lg font-bold">Regular</p>

                          <p className="text-xs font-normal">
                            (16 Feb - 15 Mar 2027)
                          </p>
                        </div>
                      </div>
                    </th>

                    <th scope="col" className="px-4 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <Zap size={27} />

                        <div className="text-left">
                          <p className="text-lg font-bold">On-Spot</p>

                          <p className="text-xs font-normal">
                            (After 15 Mar 2027)
                          </p>
                        </div>
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {fees.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <tr
                        key={item.category}
                        className={`group border-b last:border-b-0 border-[#E1E7E9] transition-colors duration-300 ${
                          index % 2 === 0 ? "bg-[#FCF9F4]" : "bg-[#FBF3E5]"
                        }`}
                      >
                        <th
                          scope="row"
                          className="text-left px-5 py-4 bg-[#F3F8F9] border-r border-[#E1E7E9] group-hover:bg-[#E0F3F0] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Icon
                              size={25}
                              strokeWidth={1.8}
                              className="text-[#008577] shrink-0"
                            />

                            <span className="font-semibold">
                              {item.category}
                            </span>
                          </div>
                        </th>

                        <td className="text-center font-semibold px-4 py-4 border-r border-[#E1E7E9] group-hover:bg-[#FFF0D2]">
                          {item.early}
                        </td>

                        <td className="text-center font-semibold px-4 py-4 border-r border-[#E1E7E9] group-hover:bg-[#FFF0D2]">
                          {item.regular}
                        </td>

                        <td className="text-center font-semibold px-4 py-4 group-hover:bg-[#FFF0D2]">
                          {item.spot}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <p className="md:hidden text-xs text-gray-500 mt-2 text-center">
            Swipe horizontally to view all registration fees.
          </p>
        </motion.section>

        {/* ================= BENEFITS AND REGISTRATION STEPS ================= */}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* What's Included */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:border-r border-[#D9E2E8] lg:pr-8"
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-bold border-l-[3px] border-[#FFB000] pl-5 mb-6">
              What’s Included?
            </h2>

            <div className="space-y-3 pl-2 sm:pl-5">
              {benefits.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-3 text-sm lg:text-base"
                >
                  <CheckCircle2
                    size={23}
                    className="text-white fill-[#008B80] shrink-0"
                  />

                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* How to Register */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-bold border-l-[3px] border-[#FFB000] pl-5 mb-6">
              How to Register?
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div key={step.title} className="contents">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1 flex flex-col items-center text-center"
                    >
                      <div className="w-[76px] h-[76px] lg:w-[84px] lg:h-[84px] rounded-full bg-gradient-to-br from-[#F0FAF9] to-[#DDF2EF] flex items-center justify-center mb-3">
                        <Icon
                          size={38}
                          strokeWidth={1.8}
                          className="text-[#007E73]"
                        />
                      </div>

                      <h3 className="max-w-[145px] text-sm lg:text-base font-semibold leading-snug">
                        {step.title}
                      </h3>
                    </motion.div>

                    {index !== steps.length - 1 && (
                      <ArrowRight
                        size={26}
                        className="text-[#FFAB00] shrink-0 rotate-90 sm:rotate-0 sm:self-start sm:mt-7"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* ================= IMPORTANT NOTE ================= */}

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-9 rounded-[24px] bg-gradient-to-r from-[#EAF6F5] via-[#F8FAFA] to-[#FFF6E8] px-5 sm:px-8 py-6"
        >
          <div className="flex flex-col lg:flex-row items-center gap-5 lg:gap-8">
            <div className="flex items-center justify-center gap-5 shrink-0">
              <CalendarDays
                size={53}
                strokeWidth={1.8}
                className="text-[#008577]"
              />

              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                Important Note
              </h2>
            </div>

            <div className="hidden lg:block w-[2px] h-20 bg-[#FFB000]" />

            <ul className="list-disc pl-5 space-y-1 text-sm lg:text-base leading-relaxed">
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </motion.section>
      </div>

      {/* ================= CTA SECTION ================= */}

      <section
        className="relative bg-[#004B53] bg-no-repeat bg-center py-10 sm:py-12 px-5 text-center text-white"
        style={{
          backgroundImage: `url(${ctaBg})`,
          backgroundSize: "100% 270%",
        }}
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-5xl mx-auto"
        >
          <h2 className="font-serif text-2xl text-white sm:text-3xl lg:text-4xl font-[600] leading-tight">
            Register for{" "}
            <span className="text-[#FFD34F]">IntelliSynora 2027</span>
          </h2>

          <p className="text-sm sm:text-base mt-3 mb-6 text-white/95">
            Be part of a global platform for AI and ML research, innovation and
            impact.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/contact"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-3 rounded-full bg-gradient-to-b from-[#FFF0A5] to-[#FFBF25] text-[#080D35] px-8 py-3 text-sm font-bold shadow-md hover:shadow-lg transition-all"
              >
                Register Now
                <ArrowRight size={17} />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto"
            >
              <Link
                to="/contact"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-3 rounded-full border border-white px-8 py-3 text-sm font-semibold hover:bg-white hover:text-[#005B60] transition-all duration-300"
              >
                Contact Us
                <ArrowRight size={17} />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
