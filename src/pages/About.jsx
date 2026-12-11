// import { Target, Flag, Building2, Cpu, Layers, Database, Settings, Network, Leaf } from 'lucide-react';
// import { Hero, Section, Split, Tile, Strip, CTA } from '../components/Design';
// import { conference } from '../data/conferenceData';
// import { benefits } from '../data/designData';
// export default function About(){return <><Hero image="about" eyebrow="ABOUT THE CONFERENCE" title={<>About <span className="block">{conference.shortName}</span></>}/><Section title={`About ${conference.shortName}`}><Split image="campus"><p>{conference.shortName} is an international conference that brings together researchers, academicians, industry professionals and students to exchange ideas, present research findings and discuss emerging trends in Artificial Intelligence and Machine Learning.</p><p>The conference promotes rigorous research, reproducible methods and ethical publication. Eligible manuscripts may be considered for peer-reviewed journal publication, subject to journal scope, editorial assessment and independent peer review.</p></Split><div className="vision-grid"><Tile icon={Target} title="Vision" text="To advance credible, peer-reviewed AI and ML research and responsible intelligent technologies through international scholarly exchange."/><Tile icon={Flag} title="Mission" text="Bring together diverse stakeholders, promote high-quality research, encourage collaboration and support impactful, sustainable AI and ML solutions."/></div></Section><Section title={`Why ${conference.shortName}?`}><div className="tiles four">{benefits.map(x=><Tile key={x.title} {...x}/>)}</div></Section><Section title="Our Organizing Institutions"><div className="tiles four">{['Host Institution','Academic Partner','International Partner','Technical Partner'].map(x=><Tile key={x} icon={Building2} title={x} text="To Be Announced"/>)}</div></Section><Section title="Key Focus Areas"><Strip items={[{icon:Cpu,title:'AI Technologies'},{icon:Layers,title:'Machine Learning'},{icon:Database,title:'Data Science & Analytics'},{icon:Settings,title:'Intelligent Systems'},{icon:Network,title:'Real-World Applications'},{icon:Leaf,title:'Ethical & Sustainable AI'}]}/></Section><CTA/></>}

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ChevronRight,
  ArrowRight,
  Target,
  Flag,
  Users,
  Lightbulb,
  Network,
  ChartNoAxesColumnIncreasing,
  Cpu,
  Layers,
  Database,
  Settings,
  Leaf,
} from "lucide-react";

import aboutBg from "../assets/images/about_bg.png";
import aboutImg from "../assets/images/aboutimg.webp";
import ctaBg from "../assets/images/about-cta.png";

import sarangani from "../assets/images/batangasUniversityLogo.webp";
import perpetual from "../assets/images/university-of-Perpetual-logo.webp";
import himalayan from "../assets/images/himalayan-University-logo.webp";
import raisoni from "../assets/images/global-research-collaboration-logo.webp";

const About = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const whyConference = [
    {
      icon: Users,
      title: "Global Collaboration",
      description: "Connect with researchers and experts worldwide.",
    },
    {
      icon: Lightbulb,
      title: "Knowledge Sharing",
      description: "Exchange latest research ideas and practical insights.",
    },
    {
      icon: Network,
      title: "Interdisciplinary Approach",
      description: "Explore diverse applications across sectors and domains.",
    },
    {
      icon: ChartNoAxesColumnIncreasing,
      title: "Sustainable Future",
      description: "Drive AI and ML for real-world and societal impact.",
    },
  ];

  const institutions = [
    {
      logo: sarangani,
      name: "University of Sarangani",
      location: "Alabel, Sarangani Province, Philippines",
    },
    {
      logo: perpetual,
      name: "University of Perpetual Help System DALTA",
      location: "Calamba, Laguna, Philippines",
    },
    {
      logo: himalayan,
      name: "Himalayan University",
      location: "Itanagar, Arunachal Pradesh, India",
    },
    {
      logo: raisoni,
      name: "G H Raisoni International Institute of Engineering & Technology",
      location: "Nagpur, Maharashtra, India",
    },
  ];

  const focusAreas = [
    {
      icon: Cpu,
      title: "AI Technologies",
    },
    {
      icon: Layers,
      title: "Machine Learning",
    },
    {
      icon: Database,
      title: "Data Science & Analytics",
    },
    {
      icon: Settings,
      title: "Intelligent Systems",
    },
    {
      icon: Network,
      title: "Real-World Applications",
    },
    {
      icon: Leaf,
      title: "Ethical & Sustainable AI",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#F8FAFB] text-[#08163D]">
      
{/* ================= HERO SECTION ================= */}

<section
  className="relative flex min-h-[240px] items-center overflow-hidden bg-[#F5F9FA] sm:min-h-[360px] lg:min-h-[380px]"
>
  {/* Background Image */}

  <div
    className="absolute inset-0 bg-[length:auto_100%] bg-right bg-no-repeat sm:bg-[length:100%_100%] sm:bg-center"
    style={{
      backgroundImage: `url(${aboutBg})`,
    }}
  />

  {/* Mobile Background Overlay */}

  <div className="absolute inset-0 bg-gradient-to-r from-[#F5F9FA] via-[#F5F9FA]/90 to-transparent sm:hidden" />

  {/* Hero Content */}

  <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 py-10 sm:px-10 lg:px-16">

    <motion.div
      initial={{ opacity: 0, x: -35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-full sm:max-w-[60%] lg:max-w-[52%]"
    >

      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[2px] sm:text-[12px] sm:tracking-[3px]">
        About the Conference
      </p>

      <h1
        className="text-[26px] font-semibold leading-[1.15] sm:text-[36px] lg:text-[38px] xl:text-[40px]"
        style={{
          fontFamily: "Georgia, serif",
        }}
      >
        About

        <span className="mt-1 block">
          IntelliSynora{" "}
          <span className="text-[#E5A000]">
            2027
          </span>
        </span>

      </h1>

      <div className="mt-5 h-[3px] w-16 bg-gradient-to-r from-[#E5A000] to-[#F8D77D]" />

    </motion.div>

  </div>

</section>


      {/* ================= BREADCRUMB ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-3 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 text-[13px] font-medium"
        >
          <Link
            to="/"
            className="flex items-center gap-3 transition-colors duration-300 hover:text-[#00665F]"
          >
            <Home size={19} className="text-[#00665F]" />
            Home
          </Link>

          <ChevronRight size={15} className="text-[#00665F]" />

          <span className="font-semibold">About</span>
        </motion.div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="mx-auto max-w-[1440px] px-6 pb-6 pt-3 sm:px-10 lg:px-16">
        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex items-center justify-center gap-5"
        >
          <span className="hidden h-[2px] w-24 bg-gradient-to-r from-transparent to-[#E5A000] sm:block" />

          <h2
            className="text-center text-xl font-semibold leading-tight sm:text-2xl lg:text-[32px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            About IntelliSynora 2027
          </h2>

          <span className="hidden h-[2px] w-24 bg-gradient-to-l from-transparent to-[#E5A000] sm:block" />
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* About Content */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-[#E5A000] pl-6 lg:pl-8"
          >
            <p className="text-[14px] leading-[1.65] text-[#172033]">
              IntelliSynora 2027 is an international peer-reviewed research conference dedicated to Artificial Intelligence and Machine Learning. It provides a forum for researchers, faculty, students and practitioners to present original studies, discuss emerging methods and receive scholarly feedback.
            </p>

            <p className="mt-4 text-[14px] leading-[1.65] text-[#172033]">
              The conference promotes rigorous research, reproducible methods and ethical publication. Eligible manuscripts may be considered for peer-reviewed journal publication, subject to journal scope, editorial assessment and independent peer review.
            </p>
          </motion.div>

          {/* About Image */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[24px]"
          >
            <img
              src={aboutImg}
              alt="Modern academic and research campus"
              loading="lazy"
              className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.025]"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= VISION AND MISSION ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-4 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-4 rounded-[22px] border border-[#D7EBE9] bg-gradient-to-r from-[#E5F4F3] via-[#F5FAFA] to-[#E5F4F3] p-3 lg:grid-cols-2 lg:gap-5">
          {/* Vision */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative flex min-h-[155px] overflow-hidden rounded-[20px] border border-[#DCEBEA] bg-gradient-to-br from-white to-[#F1F6F6] shadow-sm transition-all duration-300 hover:shadow-md"
          >
            {/* Decorative Background */}

            <div className="absolute bottom-0 left-0 top-0 w-[110px] rounded-br-[85px] rounded-tl-[20px] bg-[#BDE8E3] sm:w-[145px]" />

            {/* Vision Icon */}

            <div className="relative z-10 flex w-[85px] shrink-0 items-center justify-center self-stretch rounded-br-[90px] rounded-tl-[20px] bg-gradient-to-br from-[#24A99E] via-[#007B76] to-[#004D50] sm:w-[115px]">
              <Target
                size={44}
                strokeWidth={1.7}
                className="text-white transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Vision Content */}

            <div className="relative z-10 flex flex-1 flex-col justify-center px-4 py-5 sm:px-6">
              <h3
                className="text-xl font-semibold sm:text-2xl lg:text-[28px]"
                style={{
                  fontFamily: "Georgia, serif",
                }}
              >
                Vision
              </h3>

              <div className="mb-3 mt-2 h-[2px] w-12 bg-gradient-to-r from-[#E5A000] to-transparent" />

              <p className="text-[14px] leading-[1.65] text-[#172033]">
                To advance credible, peer-reviewed AI and ML research and responsible intelligent technologies through international scholarly exchange.
              </p>
            </div>
          </motion.div>

          {/* Mission */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative flex min-h-[155px] overflow-hidden rounded-[20px] border border-[#DCEBEA] bg-gradient-to-br from-white to-[#F1F6F6] shadow-sm transition-all duration-300 hover:shadow-md"
          >
            {/* Decorative Background */}

            <div className="absolute bottom-0 left-0 top-0 w-[110px] rounded-br-[85px] rounded-tl-[20px] bg-[#BDE8E3] sm:w-[145px]" />

            {/* Mission Icon */}

            <div className="relative z-10 flex w-[85px] shrink-0 items-center justify-center self-stretch rounded-br-[90px] rounded-tl-[20px] bg-gradient-to-br from-[#24A99E] via-[#007B76] to-[#004D50] sm:w-[115px]">
              <Flag
                size={44}
                strokeWidth={1.7}
                className="text-white transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            {/* Mission Content */}

            <div className="relative z-10 flex flex-1 flex-col justify-center px-4 py-5 sm:px-6">
              <h3
                className="text-xl font-semibold sm:text-2xl lg:text-[28px]"
                style={{
                  fontFamily: "Georgia, serif",
                }}
              >
                Mission
              </h3>

              <div className="mb-3 mt-2 h-[2px] w-12 bg-gradient-to-r from-[#E5A000] to-transparent" />

              <p className="text-[14px] leading-[1.65] text-[#172033]">
                To encourage original research, constructive peer review, ethical scholarly communication and interdisciplinary collaboration in AI and ML.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= WHY AIML IntelliSynora ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-16">
        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center justify-center gap-5"
        >
          <span className="hidden h-[2px] w-20 bg-gradient-to-r from-transparent to-[#E5A000] sm:block" />

          <h2
            className="text-center text-[20px] font-semibold sm:text-[22px] lg:text-[26px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Why IntelliSynora 2027?
          </h2>

          <span className="hidden h-[2px] w-20 bg-gradient-to-l from-transparent to-[#E5A000] sm:block" />
        </motion.div>

        {/* Why Conference Cards */}

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {whyConference.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="h-full"
              >
                <div className="group relative flex h-full min-h-[170px] flex-col items-center overflow-hidden rounded-[16px] border border-[#DCE6E8] bg-gradient-to-b from-white to-[#EDF3F3] px-5 pb-8 pt-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00665F] hover:shadow-lg">
                  {/* Bottom Curved Design */}

                  <svg
                    viewBox="0 0 300 45"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-10 w-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id={`wave-${index}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#D4F2EE" />

                        <stop offset="100%" stopColor="#80D9CD" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 12 C100 60 210 42 300 0 L300 45 L0 45 Z"
                      fill={`url(#wave-${index})`}
                    />
                  </svg>

                  <Icon
                    size={42}
                    strokeWidth={1.6}
                    className="relative z-10 mb-3 text-[#00665F] transition-transform duration-300 group-hover:scale-110"
                  />

                  <h3 className="relative z-10 mb-2 max-w-[200px] text-[15px] font-semibold leading-tight">
                    {item.title}
                  </h3>

                  <p className="relative z-10 max-w-[240px] text-[14px] leading-relaxed text-[#172033]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= ORGANIZING INSTITUTIONS ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-16">
        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center justify-center gap-5"
        >
          <span className="hidden h-[2px] w-20 bg-gradient-to-r from-transparent to-[#E5A000] sm:block" />

          <h2
            className="text-center text-[20px] font-semibold sm:text-[22px] lg:text-[26px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Our Organizing Institutions
          </h2>

          <span className="hidden h-[2px] w-20 bg-gradient-to-l from-transparent to-[#E5A000] sm:block" />
        </motion.div>

        {/* Institution Cards */}

        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {institutions.map((institution, index) => (
            <motion.div
              key={institution.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="h-full"
            >
              <div className="group flex h-full min-h-[175px] flex-col items-center justify-center rounded-[16px] border border-[#DCE6E8] bg-gradient-to-b from-white to-[#EDF3F3] px-4 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00665F] hover:shadow-lg">
                <img
                  src={institution.logo}
                  alt={institution.name}
                  loading="lazy"
                  className="mb-3 h-[65px] w-[90px] object-contain transition-transform duration-300 group-hover:scale-110"
                />

                <h3 className="mb-2 max-w-[240px] text-[14px] font-semibold leading-tight">
                  {institution.name}
                </h3>

                <p className="max-w-[210px] text-[13px] leading-relaxed text-[#172033]">
                  {institution.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= KEY FOCUS AREAS ================= */}

      <section className="mx-auto max-w-[1440px] px-6 pb-7 pt-4 sm:px-10 lg:px-16">
        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5 flex items-center justify-center gap-5"
        >
          <span className="hidden h-[2px] w-24 bg-gradient-to-r from-transparent to-[#E5A000] sm:block" />

          <h2
            className="text-center text-[20px] font-semibold sm:text-[22px] lg:text-[26px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Key Focus Areas
          </h2>

          <span className="hidden h-[2px] w-24 bg-gradient-to-l from-transparent to-[#E5A000] sm:block" />
        </motion.div>

        {/* Focus Area Cards */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-y-4 rounded-[16px] border border-[#DCE6E8] bg-gradient-to-b from-white to-[#F1F6F6] px-3 py-5 shadow-sm sm:grid-cols-3 lg:grid-cols-6"
        >
          {focusAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative flex min-h-[75px] flex-col items-center justify-center px-3 text-center ${
                  index !== focusAreas.length - 1
                    ? "lg:border-r lg:border-[#B7C7CE]"
                    : ""
                }`}
              >
                <Icon
                  size={36}
                  strokeWidth={1.6}
                  className="mb-2 text-[#00665F] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                />

                <h3 className="max-w-[125px] text-[13px] font-semibold leading-tight transition-colors duration-300 group-hover:text-[#00665F]">
                  {item.title}
                </h3>
              </div>
            );
          })}
        </motion.div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section
        className="relative flex min-h-[180px] items-center justify-center overflow-hidden bg-[#004D50] px-5 py-7 text-center text-white"
        style={{
          backgroundImage: `url(${ctaBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h2
            className="text-[28px] font-[550] leading-tight text-white sm:text-[30px] lg:text-[32px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Be Part of{" "}
            <span className="text-[#FFD34E]">IntelliSynora 2027</span>
          </h2>

          <p className="mt-2 text-[14px] text-white sm:text-[15px] lg:text-[16px]">
            Join the global dialogue on AI and Machine Learning.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            {/* Register Button */}

            <Link
              to="/registration"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#FFE899] to-[#F4B82C] px-5 py-2 text-sm font-medium text-[#08163D] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Register Now
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            {/* Submit Paper Button */}

            <Link
              to="/paper-submission"
              className="group inline-flex items-center justify-center gap-3 rounded-lg border border-white bg-transparent px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#00665F]"
            >
              Submit Your Paper
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default About;
