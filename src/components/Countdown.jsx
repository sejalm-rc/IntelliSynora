import { useEffect, useState } from "react";
import { conference } from "../data/conferenceData";

// Returns the time left, or null if no valid date is configured.
function getTimeLeft() {
  const target = new Date(conference.startDate).getTime();
  if (!conference.startDate || Number.isNaN(target)) return null;
  const diff = Math.max(target - Date.now(), 0);
  return {
    Days: Math.floor(diff / 86400000),
    Hours: Math.floor((diff / 3600000) % 24),
    Minutes: Math.floor((diff / 60000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    if (!timeLeft) return; // nothing to tick without a valid date
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!timeLeft) {
    return (
      <div className="rounded-md border border-dashed border-primary/40 bg-white px-6 py-8 text-center">
        <p className="font-display text-3xl font-bold text-primary">Coming Soon</p>
        <p className="mt-2 text-slate-600">The countdown starts once the conference date is confirmed.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4" role="timer" aria-label="Time until the conference">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="rounded-md border border-slate-200 bg-white px-4 py-5 text-center shadow-soft">
          <p className="font-display text-4xl font-bold tabular-nums text-primary sm:text-5xl">
            {String(value).padStart(2, "0")}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-500">{unit}</p>
        </div>
      ))}
    </div>
  );
}
