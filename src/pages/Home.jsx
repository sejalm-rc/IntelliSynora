// import { CalendarDays, MapPin, Users } from 'lucide-react';
// import { Hero, Section, Split, Strip, Tile, CTA, Action } from '../components/Design';
// import { conference, importantDates } from '../data/conferenceData';
// import { homeTracks } from '../data/designData';
// export default function Home(){return <><Hero home image="home" eyebrow="INTERNATIONAL CONFERENCE ON" title={<>Artificial Intelligence and Machine Learning <span className="teal-text">{conference.shortName}</span></>}><p className="hero-theme">{conference.theme}</p><div className="actions"><Action to="/submit-paper">Submit Your Paper</Action><Action outline>Register Now</Action></div></Hero><div className="container-page home-facts"><Strip items={[{icon:CalendarDays,title:'Conference Dates',text:conference.dateText},{icon:MapPin,title:'Venue',text:conference.location},{icon:Users,title:'Conference Format',text:'To Be Announced'}]}/></div><Section><Split title="A Platform for AI and ML Research and Innovation" eyebrow="ABOUT THE CONFERENCE" image="research" reverse><p>{conference.shortName} will bring together researchers, academicians and industry professionals to exchange ideas, present research findings and explore emerging trends in artificial intelligence and machine learning.</p><Action to="/about" outline>Learn More</Action></Split></Section><Section title="Conference Tracks"><div className="tiles six">{homeTracks.map(({icon,title})=><Tile key={title} icon={icon} title={title}/>)}</div><div className="center-action"><Action to="/conference-tracks" outline>View All Tracks</Action></div></Section><Section title="Important Dates"><div className="date-line">{importantDates.map(d=><div key={d.label}><strong>{d.label}</strong><p>{d.date}</p></div>)}</div></Section><Section><Split title="Contribute Your Research" eyebrow="CALL FOR PAPERS" image="books"><p>We invite original and high-quality research papers from researchers, faculty members, industry professionals and postgraduate students in AI, Machine Learning and related technologies.</p><Action to="/submit-paper">Submit Your Paper</Action></Split></Section><CTA/></>}



import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  BrainCircuit,
  Layers,
  Network,
  ScanEye,
  ChartNoAxesColumnIncreasing,
  ShieldCheck,
} from "lucide-react";

import homeBg from "../assets/images/home-bg.png";
import aboutImg from "../assets/images/home-about.png";
import paperImg from "../assets/images/home-call-for-paper.png";
import ctaBg from "../assets/images/home-cta.png";

const Home = () => {
  const tracks = [
    {
      title: "Artificial Intelligence",
      icon: BrainCircuit,
    },
    {
      title: "Machine Learning",
      icon: Layers,
    },
    {
      title: "Generative AI and LLMs",
      icon: Network,
    },
    {
      title: "Computer Vision",
      icon: ScanEye,
    },
    {
      title: "Data Science and Analytics",
      icon: ChartNoAxesColumnIncreasing,
    },
    {
      title: "AI for Sustainable Applications",
      icon: ShieldCheck,
    },
  ];

  const importantDates = [
    "Abstract Submission",
    "Full Paper Submission",
    "Notification of Acceptance",
    "Camera-Ready Submission",
    "Registration Deadline",
    "Conference Dates",
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="overflow-hidden bg-[#F8FAFB] text-[#08163D]">

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[360px] items-center bg-[#F5F9FA] bg-no-repeat lg:min-h-[400px] xl:min-h-[470px]"
        style={{
          backgroundImage: `url(${homeBg})`,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
        }}
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 lg:px-16">

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full rounded-xl bg-white/90 p-5 sm:w-[65%] md:w-[55%] lg:w-[52%] lg:bg-transparent lg:p-0"
          >
            <p className="mb-3 text-[11px] font-[600] uppercase tracking-[3px] sm:text-[12px]">
              International Conference on
            </p>

            <h1
              className="text-[30px] font-semibold leading-[1.12] sm:text-[36px] lg:text-[38px] xl:text-[40px]"
              style={{
                fontFamily: "Georgia, serif",
              }}
            >
              Artificial Intelligence and
              <br className="hidden lg:block" />
              {" "}Machine Learning

              <span className="mt-1 block text-[#00665F]">
                AIML Nexus 2027
              </span>
            </h1>

            <div className="my-5 h-[3px] w-16 bg-[#E5A000]" />

            <p className="max-w-[460px] text-base font-medium italic leading-relaxed sm:text-lg lg:text-xl">
              Advancing Intelligent Systems for a Smarter
              and Sustainable Future.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">

              <Link
                to="/paper-submission"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00786F] to-[#004D50] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                Submit Your Paper

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/registration"
                className="group inline-flex items-center justify-center gap-2 rounded-lg border border-[#00665F] bg-white/80 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-[#00665F] hover:text-white"
              >
                Register Now

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

            </div>
          </motion.div>

        </div>
      </section>


      {/* ================= CONFERENCE INFORMATION ================= */}

      <section className="relative mx-auto max-w-[1440px] px-6 pt-3 sm:px-10 lg:px-16">

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 rounded-xl border border-[#E3EBED] bg-white px-6 py-5 shadow-[0_4px_15px_rgba(8,22,61,0.08)] md:grid-cols-3"
        >

          {/* Conference Dates */}

          <div className="flex items-center justify-center gap-5 border-b border-[#E5A000]/40 py-4 md:border-b-0 md:border-r md:py-1">

            <CalendarDays
              size={42}
              strokeWidth={1.6}
              className="shrink-0 text-[#00665F]"
            />

            <div>
              <p className="text-sm font-semibold">
                Conference Dates
              </p>

              <h3 className="mt-1 text-[15px] font-semibold">
                To Be Announced
              </h3>
            </div>

          </div>

          {/* Venue */}

          <div className="flex items-center justify-center gap-5 border-b border-[#E5A000]/40 py-4 md:border-b-0 md:border-r md:py-1">

            <MapPin
              size={42}
              strokeWidth={1.6}
              className="shrink-0 text-[#00665F]"
            />

            <div>
              <p className="text-sm font-semibold">
                Venue
              </p>

              <h3 className="mt-1 text-[15px] font-semibold">
                To Be Announced
              </h3>
            </div>

          </div>

          {/* Conference Format */}

          <div className="flex items-center justify-center gap-5 py-4 md:py-1">

            <Users
              size={42}
              strokeWidth={1.6}
              className="shrink-0 text-[#00665F]"
            />

            <div>
              <p className="text-sm font-semibold">
                Conference Format
              </p>

              <h3 className="mt-1 text-[15px] font-semibold">
                In-Person / Hybrid
              </h3>
            </div>

          </div>

        </motion.div>

      </section>


      {/* ================= ABOUT SECTION ================= */}

      <section className="mx-auto max-w-[1440px] px-6 pb-8 pt-12 sm:px-10 lg:px-16">

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* About Image */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[28px]"
          >
            <img
              src={aboutImg}
              alt="Artificial intelligence and machine learning research"
              loading="lazy"
              className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.025]"
            />
          </motion.div>

          {/* About Content */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-[#E5A000] pl-6 lg:pl-10"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-[2px] text-[#00665F]">
              About the Conference
            </p>

            <h2
              className="mb-4 text-1xl font-semibold leading-tight sm:text-2xl lg:text-[32px]"
              style={{
                fontFamily: "Georgia, serif",
              }}
            >
              A Platform for AI and ML
              Research and Innovation
            </h2>

            <p className="text-[14px] leading-[1.65] text-[#172033]">
              AIML Nexus 2027 will bring together researchers,
              academicians and industry professionals to
              exchange ideas, present research findings and
              explore emerging trends in artificial
              intelligence and machine learning.
            </p>

            <Link
              to="/about"
              className="group mt-5 inline-flex items-center gap-3 rounded-lg border border-[#00665F] px-6 py-2.5 text-sm font-[550] transition-all duration-300 hover:-translate-y-1 hover:bg-[#00665F] hover:text-white"
            >
              Learn More

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

          </motion.div>

        </div>

      </section>


      {/* ================= CONFERENCE TRACKS ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-7 sm:px-10 lg:px-16">

        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center justify-center gap-5"
        >
          <span className="hidden h-[2px] w-20 bg-gradient-to-r from-[#F8D77D] to-[#D89200] sm:block" />

          <h2 className="text-center text-[20px] font-[600] uppercase tracking-wide sm:text-[22px] lg:text-[26px]">
            Conference Tracks
          </h2>

          <span className="hidden h-[2px] w-20 bg-gradient-to-l from-[#F8D77D] to-[#D89200] sm:block" />

        </motion.div>

        {/* Track Cards */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

          {tracks.map((track, index) => {
            const Icon = track.icon;

            return (
              <motion.div
                key={track.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
              >
                <Link
                  to="/conference-tracks"
                  className="group flex h-full min-h-[145px] flex-col items-center justify-center rounded-xl border border-[#DCE6E8] bg-gradient-to-b from-[#F8FAFA] to-[#EDF3F3] px-3 py-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#00665F] hover:shadow-lg"
                >
                  <Icon
                    size={46}
                    strokeWidth={1.6}
                    className="mb-3 text-[#00665F] transition-transform duration-300 group-hover:scale-110"
                  />

                  <h3 className="max-w-[140px] text-sm font-[600] leading-tight text-[#08163D]">
                    {track.title}
                  </h3>

                </Link>
              </motion.div>
            );
          })}

        </div>

      </section>


      {/* ================= IMPORTANT DATES ================= */}

      <section className="mx-auto max-w-[1440px] px-6 py-9 sm:px-10 lg:px-16">

        {/* Section Heading */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={fadeUp}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex items-center justify-center gap-5"
        >
          <span className="hidden h-[2px] w-20 bg-gradient-to-r from-[#F8D77D] to-[#D89200] sm:block" />

          <h2 className="text-center text-[20px] font-[600] uppercase tracking-wide sm:text-[22px] lg:text-[26px]">
            Important Dates
          </h2>

          <span className="hidden h-[2px] w-20 bg-gradient-to-l from-[#F8D77D] to-[#D89200] sm:block" />

        </motion.div>

        {/* Dates Timeline */}

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

          {/* Horizontal Timeline Line */}

          <div className="absolute left-[8.33%] right-[8.33%] top-[7px] hidden h-[2px] bg-[#00665F] lg:block" />

          {importantDates.map((date, index) => (
            <motion.div
              key={date}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="relative flex flex-col items-center"
            >

              {/* Timeline Circle */}

              <span className="relative z-10 mb-3 hidden h-4 w-4 rounded-full border-[3px] border-[#009B68] bg-white lg:block" />

              {/* Date Card */}

              <div className="flex min-h-[100px] w-full flex-col items-center justify-center rounded-lg border border-[#DCE6E8] bg-gradient-to-b from-[#F8FAFA] to-[#EDF3F3] px-3 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00665F] hover:shadow-md">

                <h3 className="mb-2 max-w-[145px] text-sm font-[600] leading-tight">
                  {date}
                </h3>

                <p className="text-xs font-medium text-[#172033] sm:text-sm">
                  To Be Announced
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </section>


      {/* ================= CALL FOR PAPERS ================= */}

      <section className="mx-auto max-w-[1440px] px-6 pb-10 pt-5 sm:px-10 lg:px-16">

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* Call for Papers Content */}

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-[#E5A000] pl-6 lg:pl-8"
          >

            <p className="mb-2 text-sm font-semibold uppercase tracking-[2px] text-[#00665F]">
              Call for Papers
            </p>

            <h2
              className="mb-4 text-xl font-[600] leading-tight sm:text-2xl lg:text-[32px]"
              style={{
                fontFamily: "Georgia, serif",
              }}
            >
              Contribute Your Research
            </h2>

            <p className="max-w-[560px] text-[14px] leading-[1.65] text-[#172033]">
              We invite original and high-quality research
              papers from researchers, faculty members,
              industry professionals and postgraduate
              students in the areas of AI, Machine Learning
              and related technologies.
            </p>

            <Link
              to="/paper-submission"
              className="group mt-5 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#00786F] to-[#004D50] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Submit Your Paper

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </motion.div>

          {/* Call for Papers Image */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden"
          >
            <img
              src={paperImg}
              alt="Research books, notebook and laptop"
              loading="lazy"
              className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.025]"
            />
          </motion.div>

        </div>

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
            className="text-[28px] font-[550] text-white leading-tight sm:text-[30px] lg:text-[32px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Be Part of AIML Nexus 2027
          </h2>

          <p className="mt-2 text-base text-white sm:text-[15px] lg:text-[16px]">
            Join the global dialogue on AI and Machine Learning.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">

            <Link
              to="/registration"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-gradient-to-b from-[#FFE899] to-[#F4B82C] px-5 py-2 text-sm font-[500] text-[#08163D] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Register Now

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

            <Link
              to="/paper-submission"
              className="group inline-flex items-center justify-center gap-3 rounded-lg border border-white bg-transparent px-5 py-2 text-sm font-[500] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#00665F]"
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

export default Home;
