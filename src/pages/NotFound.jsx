import { Home, Compass } from "lucide-react";
import PageHero from "../components/PageHero";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" text="The page you are looking for does not exist or has been moved.">
        <Button to="/"><Home size={18} />Go to Home</Button>
        <Button to="/conference-tracks" variant="outline"><Compass size={18} />Explore tracks</Button>
      </PageHero>
      <section className="section">
        <div className="container-page">
          <p className="font-display text-8xl font-extrabold text-primary/15 sm:text-9xl">404</p>
          <p className="mt-2 text-slate-600">Check the address, or use the menu above to find what you need.</p>
        </div>
      </section>
    </>
  );
}
