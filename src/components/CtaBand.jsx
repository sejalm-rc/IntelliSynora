import Button from "./Button";
import FadeUp from "./FadeUp";
import { submitLink } from "../data/conferenceData";

// Closing call-to-action used at the bottom of inner pages.
export default function CtaBand({ title = "Be Part of the Future of Artificial Intelligence" }) {
  return (
    <section className="section">
      <div className="container-page">
        <FadeUp>
          <div className="flex flex-col items-start justify-between gap-6 rounded-md border border-primary/20 bg-mist px-6 py-10 sm:px-10 md:flex-row md:items-center">
            <h2 className="max-w-lg text-2xl font-bold sm:text-3xl">{title}</h2>
            <div className="flex flex-wrap gap-3">
              <Button to="/registration">Register Now</Button>
              <Button {...submitLink} variant="outline">Submit Your Paper</Button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
