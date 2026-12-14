// import { Users, Crown, ClipboardCheck, Settings, UserRoundCheck, GraduationCap, Network, ChartNoAxesColumn, Globe } from 'lucide-react';
// import { Hero, Section, Tile, Intro, CTA } from '../components/Design';
// import { conference } from '../data/conferenceData';
// export default function Committee(){return <><Hero image="committee" title="Committee"/><Section><Intro icon={Users} title="Conference Committees">{conference.shortName} aims to bring together academicians, researchers and industry experts to provide academic oversight and organizational support for the conference.</Intro></Section><Section title="Organizing Committee"><div className="tiles three">{[{icon:Crown,title:'Conference Chair',text:'Academic leadership, research quality and conference integrity'},{icon:Users,title:'Conference Co-Chair',text:'Support the chair and coordinate key conference activities'},{icon:ClipboardCheck,title:'Organizing Secretary',text:'Coordinate operations, communication and logistics'}].map(x=><Tile key={x.title} {...x} badge/>)}</div><p className="muted center">Committee member names to be announced.</p></Section><Section title="Steering Committee"><Intro icon={Settings} title="Strategic Guidance">Provides strategic guidance, supports academic quality and long-term collaboration.</Intro></Section><Section title="Advisory Committee"><Intro icon={UserRoundCheck} title="Expert Guidance">Provides guidance on conference themes, tracks and emerging research directions.</Intro><div className="tiles five mt-6">{[{icon:GraduationCap,title:'Academic Leadership'},{icon:Users,title:'Domain Experts'},{icon:Network,title:'Industry Representatives'},{icon:ChartNoAxesColumn,title:'Research Mentors'},{icon:Globe,title:'International Collaborators'}].map(x=><Tile key={x.title} {...x} badge/>)}</div></Section><CTA title="Join the Conference Community" description="Be part of a global platform for research, innovation and collaboration."/></>}

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ChevronRight,
  ArrowRight,
  Users,
  Crown,
  ClipboardCheck,
  Settings,
  UserRoundCheck,
  GraduationCap,
  Network,
  ChartNoAxesColumnIncreasing,
  Globe,
} from "lucide-react";

import committeeHero from "../assets/images/committe-bg.png";
import ctaBg from "../assets/images/about-cta.png";

export default function Committee() {
  const fadeUp = {
    initial: { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };

  const organizingCommittee = [
    {
      icon: Crown,
      title: "Conference Chair",
      description:
        "Academic leadership, research quality and conference integrity",
    },
    {
      icon: Users,
      title: "Conference Co-Chair",
      description: "Support the chair and coordinate key conference activities",
    },
    {
      icon: ClipboardCheck,
      title: "Organizing Secretary",
      description:
        "Coordinate operations, communication and logistical arrangements",
    },
  ];

  const advisoryMembers = [
    {
      icon: GraduationCap,
      title: "Academic Leadership",
    },
    {
      icon: Users,
      title: "Domain Experts",
    },
    {
      icon: Network,
      title: "Industry Representatives",
    },
    {
      icon: ChartNoAxesColumnIncreasing,
      title: "Research Mentors",
    },
    {
      icon: Globe,
      title: "International Collaborators",
    },
  ];

  return (
    <main className="overflow-hidden bg-white text-[#08163D]">
      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[210px] items-center overflow-hidden
  bg-[#F5F9FA] sm:min-h-[250px] lg:min-h-[300px]"
      >
        {/* Background Image */}

        <div
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: `url(${committeeHero})`,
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
        font-bold leading-tight sm:text-[36px]
        lg:text-[40px]"
            >
              Committee
            </h1>

            <div
              className="mt-4 h-[4px] w-[70px]
        bg-gradient-to-r from-[#FFB800] to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* BREADCRUMB */}

      <div
        className="mx-auto flex max-w-[1280px]
      items-center gap-3 px-5 py-3 text-[13px]
      sm:px-8 lg:px-12"
      >
        <Link
          to="/"
          className="flex items-center gap-2
          transition-colors hover:text-[#00665F]"
        >
          <Home size={17} className="text-[#00665F]" />
          Home
        </Link>

        <ChevronRight size={14} className="text-[#00665F]" />

        <span className="font-semibold">Committee</span>
      </div>

      <div
        className="mx-auto max-w-[1280px]
      space-y-7 px-5 pb-10 pt-5 sm:px-8 lg:px-12"
      >
        {/* CONFERENCE COMMITTEES OVERVIEW */}

        <motion.section
          {...fadeUp}
          className="flex flex-col overflow-hidden
          rounded-[24px] border border-[#D5EEEE]
          bg-gradient-to-r from-white to-[#DFF5F4]
          shadow-sm md:flex-row md:items-center"
        >
          <div
            className="relative flex min-h-[100px]
          items-center justify-center overflow-hidden
          bg-gradient-to-br from-[#008F91] to-[#003D46]
          md:min-h-[125px] md:w-[18%] md:shrink-0
          md:rounded-r-[70px] md:border-r-[10px]
          md:border-[#FFCA3D]"
          >
            <Users size={60} strokeWidth={1.6} className="text-[#FFD45A]" />
          </div>

          <div
            className="flex flex-1 flex-col gap-4
          p-5 md:flex-row md:items-center lg:gap-7"
          >
            <h2
              className="shrink-0 font-serif
            text-[24px] font-bold leading-tight
            sm:text-[26px]"
            >
              Conference
              <br className="hidden md:block" /> Committees
            </h2>

            <div
              className="hidden h-[65px] w-[2px]
            shrink-0 bg-[#FFB800] md:block"
            />

            <p className="text-[14px] leading-[1.7]">
              The IntelliSynora 2027 committee structure supports academic
              oversight, technical program development, fair peer review and
              publication coordination. Confirmed committee members will be
              announced separately.
            </p>
          </div>
        </motion.section>

        {/* ORGANIZING COMMITTEE */}

        <section>
          <motion.div
            {...fadeUp}
            className="mb-5 flex items-center
            justify-center gap-3 sm:gap-5"
          >
            <span
              className="h-[2px] w-8 bg-gradient-to-r
            from-transparent to-[#FFB800] sm:w-24"
            />

            <h2
              className="text-center font-serif
            text-[20px] font-semibold sm:text-[22px]
            lg:text-[26px]"
            >
              Organizing Committee
            </h2>

            <span
              className="h-[2px] w-8 bg-gradient-to-r
            from-[#FFB800] to-transparent sm:w-24"
            />
          </motion.div>

          <div
            className="grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-3"
          >
            {organizingCommittee.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden
                  rounded-[20px] border border-[#DCE8EE]
                  bg-gradient-to-br from-white to-[#F1F7F7]
                  px-5 py-6 text-center shadow-sm
                  transition-shadow hover:shadow-lg"
                >
                  {/* Bottom curved decoration */}
                  <div
                    className="pointer-events-none
                  absolute -bottom-12 -right-8 h-24
                  w-[75%] rotate-[-12deg] rounded-[50%]
                  bg-gradient-to-r from-[#D4F4F0]
                  to-[#78D3D2]"
                  />

                  <div className="relative z-10">
                    {/* Golden shield badge */}
                    <div
                      className="relative mx-auto mb-3
                      flex h-[88px] w-[82px]
                      items-center justify-center
                      bg-gradient-to-b from-[#FFE27A]
                      to-[#E7A000]"
                      style={{
                        clipPath:
                          "polygon(50% 0%, 100% 23%, 100% 62%, 90% 78%, 50% 100%, 10% 78%, 0% 62%, 0% 23%)",
                      }}
                    >
                      <div
                        className="absolute inset-[3px]
                        bg-gradient-to-br from-[#008C88]
                        to-[#003C49]"
                        style={{
                          clipPath:
                            "polygon(50% 0%, 100% 23%, 100% 62%, 90% 78%, 50% 100%, 10% 78%, 0% 62%, 0% 23%)",
                        }}
                      />

                      <Icon
                        size={39}
                        strokeWidth={1.8}
                        className="relative z-10
                        text-[#FFD76A] transition-transform
                        duration-300 group-hover:scale-110"
                      />
                    </div>

                    <h3
                      className="font-serif text-[20px]
                    font-bold sm:text-[22px]"
                    >
                      {item.title}
                    </h3>

                    <div
                      className="mx-auto my-2
                    h-[2px] w-12 bg-[#FFB800]"
                    />

                    <p
                      className="mx-auto max-w-[280px]
                    text-[14px] leading-relaxed"
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* STEERING COMMITTEE */}

        <section>
          <motion.div
            {...fadeUp}
            className="mb-4 flex items-center
            justify-center gap-3 sm:gap-5"
          >
            <span
              className="h-[2px] w-8 bg-gradient-to-r
            from-transparent to-[#FFB800] sm:w-24"
            />

            <h2
              className="text-center font-serif
            text-[20px] font-bold sm:text-[22px]
            lg:text-[26px]"
            >
              Steering Committee
            </h2>

            <span
              className="h-[2px] w-8 bg-gradient-to-r
            from-[#FFB800] to-transparent sm:w-24"
            />
          </motion.div>

          <motion.div
            {...fadeUp}
            whileHover={{ y: -3 }}
            className="flex flex-col items-center gap-5
            rounded-[22px] border border-[#D5EEEE]
            bg-gradient-to-r from-[#DDF5F4]
            via-[#F7FBFA] to-[#FFF5DE]
            px-6 py-4 transition-shadow hover:shadow-md
            sm:flex-row lg:px-12"
          >
            <div
              className="relative flex h-[85px]
              w-[85px] shrink-0 items-center justify-center
              bg-gradient-to-b from-[#FFE27A]
              to-[#E7A000]"
              style={{
                clipPath:
                  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            >
              <div
                className="absolute inset-[3px]
                bg-gradient-to-br from-[#008C88]
                to-[#003C49]"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              />

              <Settings size={40} className="relative z-10 text-[#FFD76A]" />
            </div>

            <div
              className="hidden h-[50px] w-[2px]
            shrink-0 bg-[#FFB800] sm:block"
            />

            <p
              className="text-center text-[14px]
            leading-[1.7] sm:text-left"
            >
              Provides strategic guidance, ensures the academic quality of the
              conference and supports long-term impact and collaboration.
            </p>
          </motion.div>
        </section>

        {/* ADVISORY COMMITTEE */}

        <section>
          <motion.div
            {...fadeUp}
            className="mb-4 flex items-center
            justify-center gap-3 sm:gap-5"
          >
            <span
              className="h-[2px] w-8 bg-gradient-to-r
            from-transparent to-[#FFB800] sm:w-24"
            />

            <h2
              className="text-center font-serif
            text-[20px] font-bold sm:text-[22px]
            lg:text-[26px]"
            >
              Advisory Committee
            </h2>

            <span
              className="h-[2px] w-8 bg-gradient-to-r
            from-[#FFB800] to-transparent sm:w-24"
            />
          </motion.div>

          <motion.div
            {...fadeUp}
            whileHover={{ y: -3 }}
            className="flex flex-col items-center gap-5
            rounded-[22px] border border-[#D5EEEE]
            bg-gradient-to-r from-[#DDF5F4]
            via-[#F7FBFA] to-[#FFF5DE]
            px-6 py-4 transition-shadow hover:shadow-md
            sm:flex-row lg:px-12"
          >
            <div
              className="relative flex h-[85px]
              w-[85px] shrink-0 items-center justify-center
              bg-gradient-to-b from-[#FFE27A]
              to-[#E7A000]"
              style={{
                clipPath:
                  "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              }}
            >
              <div
                className="absolute inset-[3px]
                bg-gradient-to-br from-[#008C88]
                to-[#003C49]"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              />

              <UserRoundCheck
                size={40}
                className="relative z-10 text-[#FFD76A]"
              />
            </div>

            <div
              className="hidden h-[50px] w-[2px]
            shrink-0 bg-[#FFB800] sm:block"
            />

            <p
              className="text-center text-[14px]
            leading-[1.7] sm:text-left"
            >
              The advisory committee will provide guidance on research tracks,
              emerging AIML methods, reviewer expertise and ethical scholarly
              practices.
            </p>
          </motion.div>

          {/* ADVISORY MEMBER CATEGORIES */}

          <div
            className="mt-5 grid grid-cols-2 gap-3
          sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
          >
            {advisoryMembers.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="group relative overflow-hidden
                  rounded-[18px] border border-[#DCE8EE]
                  bg-gradient-to-br from-white to-[#F1F7F7]
                  px-3 py-5 text-center shadow-sm
                  transition-shadow hover:shadow-lg"
                >
                  <div
                    className="pointer-events-none
                  absolute -bottom-9 -right-5 h-16
                  w-[85%] rotate-[-12deg] rounded-[50%]
                  bg-gradient-to-r from-[#D4F4F0]
                  to-[#65CECE]"
                  />

                  <div className="relative z-10">
                    <div
                      className="mx-auto mb-3 flex
                    h-[65px] w-[65px] items-center
                    justify-center rounded-full
                    border-[3px] border-[#F4BC32]
                    bg-gradient-to-br from-[#008A85]
                    to-[#003C49] shadow-sm"
                    >
                      <Icon
                        size={32}
                        strokeWidth={1.8}
                        className="text-[#FFD76A]
                        transition-transform duration-300
                        group-hover:scale-110"
                      />
                    </div>

                    <h3
                      className="font-serif text-[16px]
                    font-bold leading-tight sm:text-[18px]"
                    >
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ================= CTA SECTION ================= */}

      <section
        className="relative flex min-h-[180px] items-center
  justify-center overflow-hidden bg-[#004D50]
  px-5 py-7 text-center text-white"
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
            className="text-[28px] font-[550] leading-tight
      text-white sm:text-[30px] lg:text-[32px]"
            style={{
              fontFamily: "Georgia, serif",
            }}
          >
            Join the{" "}
            <span className="text-[#FFD34E]">Conference Community</span>
          </h2>

          <p
            className="mt-2 text-[14px] text-white
      sm:text-[15px] lg:text-[16px]"
          >
            Be part of a global platform for research, innovation and
            collaboration.
          </p>

          {/* CTA Buttons */}

          <div
            className="mt-5 flex flex-wrap items-center
      justify-center gap-4"
          >
            {/* Register Button */}

            <Link
              to="/registration"
              className="group inline-flex items-center justify-center
        gap-3 rounded-lg bg-gradient-to-b
        from-[#FFE899] to-[#F4B82C]
        px-5 py-2 text-sm font-medium text-[#08163D]
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg"
            >
              Register Now
              <ArrowRight
                size={18}
                className="transition-transform
          group-hover:translate-x-1"
              />
            </Link>

            {/* Submit Paper Button */}

            <Link
              to="/paper-submission"
              className="group inline-flex items-center justify-center
        gap-3 rounded-lg border border-white bg-transparent
        px-5 py-2 text-sm font-medium text-white
        transition-all duration-300
        hover:-translate-y-1 hover:bg-white
        hover:text-[#00665F]"
            >
              Submit Your Paper
              <ArrowRight
                size={18}
                className="transition-transform
          group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
