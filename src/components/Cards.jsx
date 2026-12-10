import { motion } from "framer-motion";
import { staggerItem } from "./FadeUp";
import { importantDates } from "../data/conferenceData";
import speakerPlaceholder from "../assets/images/speaker-placeholder.svg";

// One research track. Used on Home (compact) and could be reused elsewhere.
export function TrackCard({ track }) {
  const Icon = track.icon;
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -4 }}
      className="group h-full rounded-md border border-slate-200 bg-white p-6 shadow-soft transition-colors hover:border-primary/50"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-md bg-mist text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Icon size={22} />
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{track.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{track.text}</p>
    </motion.article>
  );
}

// Speaker profile card. Shows a labelled placeholder until an image is provided.
export function SpeakerCard({ speaker }) {
  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -6 }}
      className="h-full overflow-hidden rounded-md border border-slate-200 bg-white shadow-soft transition-shadow hover:shadow-lift"
    >
      <img
        src={speaker.image || speakerPlaceholder}
        alt={speaker.image ? `Portrait of ${speaker.name}` : "Speaker photo placeholder"}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="p-5">
        {!speaker.image && (
          <span className="mb-2 inline-block rounded bg-mist px-2 py-0.5 text-xs font-semibold text-primary">Placeholder</span>
        )}
        <h3 className="text-lg font-semibold">{speaker.name}</h3>
        <p className="mt-1 text-sm text-slate-600">{speaker.designation}</p>
        <p className="text-sm text-slate-600">{speaker.institution}</p>
        <p className="mt-3 border-t border-slate-100 pt-3 text-sm font-medium text-teal-dark">{speaker.expertise}</p>
      </div>
    </motion.article>
  );
}

// Responsive timeline: vertical on mobile, horizontal on large screens.
export function DatesTimeline() {
  return (
    <ol className="relative grid gap-8 border-l-2 border-primary/25 lg:grid-cols-6 lg:gap-6 lg:border-l-0 lg:border-t-2">
      {importantDates.map((item) => (
        <motion.li
          key={item.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="relative pl-6 lg:pl-0 lg:pt-6"
        >
          <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-[3px] border-primary bg-white lg:-top-[9px] lg:left-0" />
          <p className="text-sm font-semibold text-teal-dark">{item.date}</p>
          <p className="mt-1 font-semibold leading-snug">{item.label}</p>
        </motion.li>
      ))}
    </ol>
  );
}
