// import { Megaphone, CalendarDays, Info } from 'lucide-react';
// import { Hero, Section, Tile, Intro, CTA, Action } from '../components/Design';
// import { researchTracks, submissionSteps } from '../data/designData';
// import { conference, importantDates, submissionGuidelines } from '../data/conferenceData';
// export default function CallForPapers(){return <><Hero image="papers" title="Call for Papers" eyebrow="RESEARCH & INNOVATION"/><Section><Intro icon={Megaphone} title="Call for Papers">{conference.shortName} invites original, high-quality research papers from academicians, researchers, industry professionals and postgraduate students on themes related to AI and Machine Learning.</Intro></Section><Section title="Topics of Interest"><div className="tiles four">{researchTracks.map(({icon,title})=><Tile key={title} icon={icon} title={title}/>)}</div></Section><Section><div className="two-panels"><div><h2>Paper Submission</h2><div className="steps">{submissionSteps.map(({icon:Icon,title,text})=><div key={title}><Icon/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div><Action to="/submit-paper">Submit Your Paper</Action></div><div><h2>Important Dates</h2><div className="deadlines">{importantDates.map(d=><div key={d.label}><CalendarDays size={21}/><strong>{d.label}</strong><span>{d.date}</span></div>)}</div></div></div></Section><Section title="Submission Guidelines"><div className="guidelines" id="guidelines"><Info size={32}/><ul>{submissionGuidelines.map(x=><li key={x}>{x}</li>)}</ul></div></Section><CTA title="Submit Your Research" description="Share original AIML research and receive scholarly feedback through the conference review process." primary="Submit Your Paper" to="/submit-paper" secondary="Contact Us" secondaryTo="/contact"/></>}

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Home,
  ChevronRight,
  Megaphone,
  Brain,
  Cpu,
  Database,
  Network,
  Monitor,
  Settings,
  Bot,
  Leaf,
  FilePenLine,
  Upload,
  MailCheck,
  CalendarDays,
  CalendarCheck,
  FileText,
  Info,
  ArrowRight,
} from "lucide-react";

import callForPaperBg from "../assets/images/callforpap-bg.png";
import ctaBg from "../assets/images/about-cta.png";

export default function CallForPapers() {
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  const topics = [
    {
      title: "Artificial Intelligence",
      icon: Brain,
    },
    {
      title: "Machine Learning",
      icon: Cpu,
    },
    {
      title: "Data Science & Analytics",
      icon: Database,
    },
    {
      title: "Deep Learning & Neural Networks",
      icon: Network,
    },
    {
      title: "AI in Real-World Applications",
      icon: Monitor,
    },
    {
      title: "Intelligent Systems",
      icon: Settings,
    },
    {
      title: "Robotics & Automation",
      icon: Bot,
    },
    {
      title: "Trustworthy & Sustainable AI",
      icon: Leaf,
    },
  ];

  const submissionSteps = [
    {
      title: "Prepare Your Manuscript",
      description:
        "Prepare a complete manuscript with methods, results, limitations and references.",
      icon: FilePenLine,
    },
    {
      title: "Submit Online",
      description: "Submit through the official portal once it is announced.",
      icon: Upload,
    },
    {
      title: "Receive Confirmation",
      description:
        "Receive acknowledgement and await screening, expert review and the editorial decision.",
      icon: MailCheck,
    },
  ];

  const importantDates = [
    {
      title: "Paper Submission Deadline",
      date: "15 Feb 2027",
      icon: CalendarDays,
    },
    {
      title: "Notification of Acceptance",
      date: "15 Mar 2027",
      icon: CalendarCheck,
    },
    {
      title: "Camera-Ready Submission",
      date: "30 Mar 2027",
      icon: FileText,
    },
    {
      title: "Conference Dates",
      date: "21 – 23 Apr 2027",
      icon: CalendarDays,
    },
  ];

  const guidelines = [
    "Submit original, unpublished work that is not under consideration elsewhere.",
    "Select a relevant AIML track and explain the research gap and contribution.",
    "Follow the confirmed template and disclose funding, conflicts and relevant ethics approvals.",
    "All eligible submissions undergo expert peer review; revise in response to reviewer feedback.",
    "Report datasets, baselines, evaluation metrics and limitations where applicable.",
    "Ensure genuine authorship, accurate citations and appropriate disclosure of AI tool use.",
    "At least one author of an accepted paper must register and present.",
  ];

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
            backgroundImage: `url(${callForPaperBg})`,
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
              className="mb-2 text-[13px] font-semibold
        uppercase tracking-[4px] sm:text-[15px]"
            >
              Call for Papers
            </p>

            <h1
              className="font-serif text-[32px]
        font-semibold leading-tight sm:text-[36px]
        lg:text-[40px]"
            >
              Call for
              <br />
              Papers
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

          <span className="font-semibold">Call for Papers</span>
        </div>
      </section>

      {/* CALL FOR PAPERS INTRODUCTION */}

      <section className="mx-auto max-w-7xl px-5 pt-8 md:px-10 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col overflow-hidden rounded-[26px] border border-teal-100 bg-gradient-to-r from-white to-[#E2F3F2] shadow-sm md:flex-row md:items-center"
        >
          <div className="flex items-center md:self-stretch">
            {/* Teal Icon Box */}

            <div className="flex min-h-[110px] w-[125px] shrink-0 items-center justify-center rounded-br-[65px] rounded-tr-[35px] border-r-[10px] border-[#FFD04D] bg-gradient-to-br from-[#009C99] to-[#00434B] md:w-[180px]">
              <Megaphone
                size={58}
                strokeWidth={1.6}
                className="-rotate-12 text-white"
              />
            </div>

            <h2 className="px-5 font-serif text-2xl font-semibold leading-tight md:px-7 lg:text-3xl">
              Call for
              <br />
              Papers
            </h2>
          </div>

          <div className="m-5 hidden h-16 w-[2px] shrink-0 bg-[#FFB000] md:block" />

          <p className="px-6 pb-6 pt-4 text-sm leading-relaxed md:flex-1 md:py-5 md:pr-8 md:text-base">
            IntelliSynora 2027 invites original theoretical, experimental and
            applied research in Artificial Intelligence and Machine Learning.
            Submissions are evaluated through peer review for originality,
            technical merit, relevance and clarity. Eligible papers may be
            considered for peer-reviewed journal publication.
          </p>
        </motion.div>
      </section>

      {/* TOPICS OF INTEREST */}

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 lg:px-12">
        {/* Section Heading */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex items-center justify-center gap-4"
        >
          <div className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#FFAE00] md:w-24" />

          <h2 className="text-center font-serif
            text-[20px] font-bold sm:text-[22px]
            lg:text-[26px]">
            Topics of Interest
          </h2>

          <div className="h-[2px] w-10 bg-gradient-to-r from-[#FFAE00] to-transparent md:w-24" />
        </motion.div>

        {/* Topics Cards */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="group relative flex min-h-[155px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#DCE9ED] bg-gradient-to-br from-white to-[#F1F8F8] px-5 py-5 text-center shadow-sm transition-all duration-300 hover:border-teal-300 hover:shadow-lg"
            >
              {/* Curved Bottom Design */}

              <div className="absolute -bottom-12 -right-7 h-24 w-56 -rotate-12 rounded-[50%] bg-gradient-to-r from-[#D7F7F1] to-[#79DED2] transition-transform duration-500 group-hover:scale-110" />

              <topic.icon
                size={44}
                strokeWidth={1.7}
                className="relative z-10 mb-3 text-[#00796D] transition-transform duration-300 group-hover:scale-110"
              />

              <h3 className="relative z-10 max-w-[210px] text-lg font-semibold leading-tight md:text-[16px]">
                {topic.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PAPER SUBMISSION AND IMPORTANT DATES */}

      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          {/* PAPER SUBMISSION */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:border-r lg:border-slate-200 lg:pr-8"
          >
            
            <h2 className="mb-7 border-l-[3px] border-[#FFAE00] pl-5 font-serif text-[20px] sm:text-[22px] font-semibold lg:text-[26px]">
              Paper Submission
            </h2>

            <div className="space-y-6">
              {submissionSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="group relative flex items-start gap-5"
                >
                  {/* Step Icon */}

                  <div className="relative shrink-0">
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#FCF6E8] text-[#00796D] transition-all duration-300 group-hover:bg-[#00796D] group-hover:text-white md:h-[80px] md:w-[80px]">
                      <step.icon size={36} strokeWidth={1.8} />
                    </div>

                    {/* Dotted Connecting Line */}

                    {index !== submissionSteps.length - 1 && (
                      <div className="absolute left-1/2 top-full h-6 -translate-x-1/2 border-l-[3px] border-dotted border-[#080D45]" />
                    )}
                  </div>

                  {/* Step Content */}

                  <div className="pt-2">
                    <h3 className="mb-1 font-serif text-xl font-semibold">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-relaxed md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* IMPORTANT DATES */}

          <motion.div
            id="important-dates"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="scroll-mt-24"
          >
            <h2 className="mb-7 border-l-[3px] border-[#FFAE00] pl-5 font-serif text-[20px] sm:text-[22px] font-semibold lg:text-[26px]">
              Important Dates
            </h2>

            <div className="space-y-2">
              {importantDates.map((item) => (
                <div
                  key={item.title}
                  className="group flex flex-wrap items-center gap-3 border-b border-slate-200 py-3 last:border-b-0 sm:flex-nowrap"
                >
                  {/* Date Icon */}

                  <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-full bg-[#E5F6F4] text-[#00796D] transition-all duration-300 group-hover:bg-[#00796D] group-hover:text-white md:w-16">
                    <item.icon size={29} strokeWidth={1.8} />
                  </div>

                  {/* Date Title */}

                  <p className="min-w-0 flex-1 text-sm font-medium md:text-base">
                    {item.title}
                  </p>

                  {/* Date Badge */}

                  <span className="ml-auto shrink-0 rounded-xl bg-[#FCF3E1] px-4 py-3 text-center text-sm font-semibold sm:min-w-[130px] xl:min-w-[150px]">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SUBMISSION GUIDELINES */}

      <section
        id="submission-guidelines"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-10 md:px-10 lg:px-12"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 rounded-[26px] bg-gradient-to-r from-[#EAF6F5] via-[#FAFAF8] to-[#FCF4E5] p-6 lg:flex-row lg:items-center lg:gap-8 lg:px-10"
        >
          {/* Guidelines Heading */}

          <div className="flex shrink-0 items-center gap-5">
            <Info
              size={53}
              strokeWidth={1.8}
              className="shrink-0 text-[#00796D]"
            />


            <h2 className="font-serif text-[22px] font-semibold md:text-[26px]">
              Submission Guidelines
            </h2>
          </div>

          <div className="hidden h-14 w-[2px] shrink-0 bg-[#FFB000] lg:block" />

          {/* Guidelines Content */}

          <ul className="flex-1 list-disc space-y-1 pl-5 text-sm leading-relaxed md:text-base">
            {guidelines.map((guideline) => (
              <li key={guideline}>{guideline}</li>
            ))}
          </ul>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 md:px-10 lg:px-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-[26px] border border-teal-100 bg-[#F5F9FA] p-6 md:p-9"
        >
          <h2 className="mb-4 border-l-[3px] border-[#FFB800] pl-4 font-serif text-[22px] font-semibold md:text-[26px]">
            Peer Review &amp; Journal Publication
          </h2>
          <p className="mb-5 text-sm leading-relaxed md:text-base">
            Manuscripts are screened for scope, originality and research
            integrity before expert review. Reviewers assess methodology,
            evidence, contribution and clarity. Decisions may include
            acceptance, revision or rejection.
          </p>
          <h3 className="mb-2 font-serif text-xl font-semibold">
            Journal Publication Opportunities
          </h3>
          <p className="text-sm leading-relaxed md:text-base">
            Eligible papers may be considered for publication in peer-reviewed
            journals. Journal names, publication charges and indexing
            information will be announced after confirmation. Conference
            acceptance, registration or presentation does not guarantee journal
            acceptance or indexing. Journal editorial decisions remain
            independent.
          </p>
        </motion.div>
      </section>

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
            Submit Your <span className="text-[#FFD34E]">Research</span>
          </h2>

          <p
            className="mt-2 text-[14px] text-white
      sm:text-[15px] lg:text-[16px]"
          >
            Share original AIML research and receive scholarly feedback through
            the conference review process.
          </p>

          {/* CTA Buttons */}

          <div
            className="mt-5 flex flex-wrap items-center
      justify-center gap-4"
          >
            {/* Submit Your Paper Button */}

            <Link
              to="/paper-submission"
              className="group inline-flex items-center justify-center
        gap-3 rounded-lg bg-gradient-to-b
        from-[#FFE899] to-[#F4B82C]
        px-5 py-2 text-sm font-medium text-[#08163D]
        transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg"
            >
              Submit Your Paper
              <ArrowRight
                size={18}
                className="transition-transform
          group-hover:translate-x-1"
              />
            </Link>

            {/* View Guidelines Button */}

            <a
              href="#submission-guidelines"
              onClick={(e) => {
                e.preventDefault();

                document
                  .getElementById("submission-guidelines")
                  ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
              }}
              className="group inline-flex items-center justify-center
        gap-3 rounded-lg border border-white bg-transparent
        px-5 py-2 text-sm font-medium text-white
        transition-all duration-300
        hover:-translate-y-1 hover:bg-white
        hover:text-[#00665F]"
            >
              View Guidelines
              <ArrowRight
                size={18}
                className="transition-transform
          group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
