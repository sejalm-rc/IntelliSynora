import FadeUp from "./FadeUp";

// Section heading. align="left" (default) or "center".
export default function SectionTitle({ title, text, align = "left", className = "" }) {
  const center = align === "center";
  return (
    <FadeUp className={`mb-10 md:mb-14 ${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      <div className={`mt-4 h-1 w-14 rounded-full bg-teal ${center ? "mx-auto" : ""}`} />
      {text && <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{text}</p>}
    </FadeUp>
  );
}
