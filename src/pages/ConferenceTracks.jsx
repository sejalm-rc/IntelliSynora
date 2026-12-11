// import { FileCheck, Layers, BookOpen, CalendarDays } from 'lucide-react';
// import { Hero, Section, Tile, Strip, CTA } from '../components/Design';
// import { researchTracks,audience } from '../data/designData';
// import { conference } from '../data/conferenceData';
// export default function ConferenceTracks(){return <><Hero image="tracks" title="Conference Tracks"/><Section><div className="overview"><h2>Tracks Overview</h2><p>{conference.shortName} brings together research and practice across the broad spectrum of Artificial Intelligence and Machine Learning. Our thematic tracks are designed to foster high-quality, interdisciplinary research, innovation and real-world impact.</p></div></Section><Section title="Conference Tracks"><div className="tiles two track-list">{researchTracks.map(x=><Tile key={x.title} {...x}/>)}</div></Section><Section title="Submission Guidelines"><Strip items={[{icon:FileCheck,title:'Original and unpublished work'},{icon:Layers,title:'Relevant to a conference track'},{icon:BookOpen,title:'Follow author guidelines'},{icon:CalendarDays,title:'Submit through the portal'}]}/></Section><Section title="Who Should Submit?"><Strip items={audience}/></Section><CTA description="Contribute to cutting-edge research and innovative applications in AI and Machine Learning."/></>}



import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Home,
  ChevronRight,
  ArrowRight,
  Brain,
  Cpu,
  Database,
  Settings,
  Network,
  Monitor,
  Leaf,
  Bot,
  FileCheck,
  ClipboardList,
  Layers,
  BookOpen,
  CalendarDays,
  Users,
  GraduationCap,
  Laptop,
  UserRound,
  Landmark,
} from "lucide-react";

import confBg from "../assets/images/conf-bg.png";
import ctaBg from "../assets/images/about-cta.png";

const ConferenceTracks = () => {

  // Common animation

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  // Conference tracks data

  const tracks = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description:
        "Intelligent agents, knowledge representation, reasoning, planning and decision support.",
    },
    {
      icon: Cpu,
      title: "Machine Learning",
      description:
        "Supervised, unsupervised and reinforcement learning, optimization and model evaluation.",
    },
    {
      icon: Database,
      title: "Data Science & Analytics",
      description:
        "Data mining, big data, predictive analytics, time-series analysis and data quality.",
    },
    {
      icon: Settings,
      title: "Intelligent Systems",
      description:
        "Edge AI, IoT, multi-agent systems, intelligent automation and decision support.",
    },
    {
      icon: Network,
      title: "Deep Learning & Neural Networks",
      description:
        "Neural networks, generative AI, large language models, NLP and computer vision.",
    },
    {
      icon: Monitor,
      title: "AI in Real-World Applications",
      description:
        "AI applications in healthcare, education, finance, agriculture, industry and cybersecurity.",
    },
    {
      icon: Leaf,
      title: "Trustworthy & Sustainable AI",
      description:
        "Explainable AI, fairness, privacy, robustness, AI governance and energy-efficient learning.",
    },
    {
      icon: Bot,
      title: "Robotics & Automation",
      description:
        "Robot learning, autonomous navigation, human-robot interaction and industrial automation.",
    },
  ];

  // Submission guidelines data

  const guidelines = [
    {
      icon: ClipboardList,
      title: "Original and unpublished work",
    },
    {
      icon: Layers,
      title: "Relevant to any conference track",
    },
    {
      icon: BookOpen,
      title: "Follow the author guidelines",
    },
    {
      icon: CalendarDays,
      title: "Submit through the conference portal",
    },
  ];

  // Who should submit data

  const participants = [
    {
      icon: Users,
      title: "Researchers",
    },
    {
      icon: GraduationCap,
      title: "Academicians",
    },
    {
      icon: Laptop,
      title: "Industry Professionals",
    },
    {
      icon: UserRound,
      title: "Postgraduate Students",
    },
    {
      icon: Landmark,
      title: "Policymakers & Practitioners",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#F8FAFB] text-[#08163D]">

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[240px] items-center bg-[#F5F9FA] bg-no-repeat sm:min-h-[260px] lg:min-h-[380px] xl:min-h-[380px]"
        style={{
          backgroundImage: `url(${confBg})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >

        <div className="mx-auto w-full max-w-[1440px] px-6 py-10 sm:px-10 lg:px-16">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-fit max-w-full rounded-xl bg-white/85 p-4 sm:max-w-[60%] lg:max-w-[52%] lg:bg-transparent lg:p-0"
          >

            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[3px] sm:text-[12px]">
              Conference
            </p>

            <h1
              className="text-[30px] font-semibold leading-[1.15] sm:text-[36px] lg:text-[38px] xl:text-[40px]"
              style={{
                fontFamily: "Georgia, serif",
              }}
            >
              Conference
              <span className="block">
                Tracks
              </span>
            </h1>

            <div className="mt-5 h-[3px] w-16 bg-gradient-to-r from-[#E5A000] to-transparent" />

          </motion.div>

        </div>

      </section>


      {/* ================= BREADCRUMB ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-3 sm:px-10 lg:px-16">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-3 text-[13px] font-medium"
        >

          <Link
            to="/"
            className="flex items-center gap-3 transition-colors duration-300 hover:text-[#00665F]"
          >

            <Home
              size={19}
              className="text-[#00665F]"
            />

            Home

          </Link>

          <ChevronRight
            size={15}
            className="text-[#00665F]"
          />

          <span className="font-semibold">
            Conference Tracks
          </span>

        </motion.div>

      </section>


      {/* ================= TRACKS OVERVIEW ================= */}

      <section className="mx-auto max-w-[1440px] px-6 pb-5 pt-5 sm:px-10 lg:px-16">

        <div className="grid items-center gap-5 lg:grid-cols-[30%_1fr] lg:gap-8">

          {/* Overview Heading */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-[#E5A000] py-3 pl-5"
          >

            <h2
              className="text-[24px] font-semibold leading-tight sm:text-[28px] lg:text-[32px]"
              style={{
                fontFamily: "Georgia, serif",
              }}
            >
              Tracks Overview
            </h2>

          </motion.div>

          {/* Overview Content */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:border-l lg:border-[#DCE6E8] lg:pl-8"
          >

            <p className="text-[14px] leading-[1.65] text-[#172033]">

              IntelliSynora 2027 welcomes original theoretical, experimental and applied AI and ML research. Authors should select the track closest to their contribution and demonstrate methodological rigor, relevant evaluation and clear research significance.

            </p>

          </motion.div>

        </div>

      </section>


      {/* ================= CONFERENCE TRACKS ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-16">

        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center justify-center gap-5"
        >

          <span className="hidden h-[2px] w-24 bg-gradient-to-r from-transparent to-[#E5A000] sm:block" />

          <h2
            className="text-center text-[20px] font-semibold sm:text-[22px] lg:text-[26px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Conference Tracks
          </h2>

          <span className="hidden h-[2px] w-24 bg-gradient-to-l from-transparent to-[#E5A000] sm:block" />

        </motion.div>


        {/* Conference Tracks Cards */}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-x-6">

          {tracks.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className="h-full"
              >

                <div className="group relative flex h-full min-h-[115px] items-center gap-4 overflow-hidden rounded-[16px] border border-[#DCEBEA] bg-gradient-to-br from-white to-[#EDF5F5] px-4 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00877D] hover:shadow-lg sm:gap-5 sm:px-5">

                  {/* Bottom Right Curved Design */}

                  <svg
                    viewBox="0 0 160 60"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 right-0 h-[45px] w-[115px]"
                    aria-hidden="true"
                  >

                    <defs>

                      <linearGradient
                        id={`track-wave-${index}`}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >

                        <stop
                          offset="0%"
                          stopColor="#D4F2EE"
                        />

                        <stop
                          offset="100%"
                          stopColor="#80D9CD"
                        />

                      </linearGradient>

                    </defs>

                    <path
                      d="M0 60 C75 57 135 40 160 0 L160 60 Z"
                      fill={`url(#track-wave-${index})`}
                    />

                  </svg>


                  {/* Track Icon */}

                  <div className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#E0F3F0] transition-all duration-300 group-hover:bg-[#C8EBE6] sm:h-[76px] sm:w-[76px]">

                    <Icon
                      strokeWidth={1.6}
                      className="h-9 w-9 text-[#00665F] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
                    />

                  </div>


                  {/* Track Content */}

                  <div className="relative z-10 min-w-0 flex-1 border-l-2 border-[#E5A000] pl-4 sm:pl-5">

                    <h3 className="mb-2 text-[15px] font-semibold leading-tight transition-colors duration-300 group-hover:text-[#00665F] sm:text-[17px] lg:text-[18px]">

                      {item.title}

                    </h3>

                    <p className="text-[14px] leading-relaxed text-[#172033]">

                      {item.description}

                    </p>

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

      </section>


      {/* ================= SUBMISSION GUIDELINES ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-16">

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col overflow-hidden rounded-[18px] bg-gradient-to-r from-[#FFFAF2] to-[#F7F1E7] lg:flex-row"
        >

          {/* Submission Guidelines Heading */}

          <div className="relative flex min-h-[115px] shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-[#008A87] to-[#004D50] px-6 py-5 text-white lg:w-[30%] lg:justify-start lg:rounded-br-[100px] lg:rounded-tr-[100px] lg:border-r-[12px] lg:border-[#FFD34E]">

            <div className="flex items-center gap-5">

              <FileCheck
                size={46}
                strokeWidth={1.5}
                className="shrink-0 text-white"
              />

              <h2
                className="text-[23px] font-semibold leading-tight sm:text-[26px]"
                style={{
                  fontFamily: "Georgia, serif",
                }}
              >

                Submission
                <span className="block">
                  Guidelines
                </span>

              </h2>

            </div>

          </div>


          {/* Submission Guidelines Items */}

          <div className="grid flex-1 grid-cols-2 items-center gap-y-6 px-3 py-5 sm:grid-cols-4 lg:py-4">

            {guidelines.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className={`group flex min-h-[80px] flex-col items-center justify-center px-3 text-center ${
                    index !== guidelines.length - 1
                      ? "sm:border-r sm:border-[#BCC9CE]"
                      : ""
                  }`}
                >

                  <Icon
                    size={34}
                    strokeWidth={1.6}
                    className="mb-3 text-[#00665F] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                  />

                  <p className="max-w-[145px] text-[13px] font-medium leading-relaxed text-[#172033]">

                    {item.title}

                  </p>

                </div>

              );

            })}

          </div>

        </motion.div>

      </section>


      {/* ================= WHO SHOULD SUBMIT ================= */}

      <section className="mx-auto max-w-[1440px] px-6 pb-8 pt-3 sm:px-10 lg:px-16">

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
            Who Should Submit?
          </h2>

          <span className="hidden h-[2px] w-24 bg-gradient-to-l from-transparent to-[#E5A000] sm:block" />

        </motion.div>


        {/* Participants Cards */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-y-6 rounded-[16px] border border-[#DCEBEA] bg-gradient-to-b from-[#F5FAFA] to-[#E5F4F3] px-3 py-5 shadow-sm sm:grid-cols-3 lg:grid-cols-5"
        >

          {participants.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className={`group flex min-h-[80px] flex-col items-center justify-center px-4 text-center ${
                  index !== participants.length - 1
                    ? "lg:border-r lg:border-[#B7C7CE]"
                    : ""
                }`}
              >

                <Icon
                  size={38}
                  strokeWidth={1.6}
                  className="mb-3 text-[#00665F] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                />

                <h3 className="max-w-[150px] text-[14px] font-semibold leading-tight transition-colors duration-300 group-hover:text-[#00665F]">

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
            className="text-[28px] font-semibold leading-tight text-white sm:text-[30px] lg:text-[32px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >

            Be Part of{" "}

            <span className="text-[#FFD34E]">
              IntelliSynora 2027
            </span>

          </h2>

          <p className="mx-auto mt-2 max-w-[650px] text-[14px] leading-relaxed text-white sm:text-[15px] lg:text-[16px]">

            Contribute to cutting-edge research and innovative
            applications in AI and Machine Learning.

          </p>


          {/* CTA Buttons */}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">

            {/* Register Now */}

            <Link
              to="/registration"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#FFE899] to-[#F4B82C] px-5 py-2 text-sm font-medium text-[#08163D] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              Register Now

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </Link>


            {/* Submit Your Paper */}

            <Link
              to="/paper-submission"
              className="group inline-flex items-center justify-center gap-3 rounded-lg border border-white bg-transparent px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#00665F]"
            >

              Submit Your Paper

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </Link>

          </div>

        </motion.div>

      </section>

    </main>
  );
};

export default ConferenceTracks;
