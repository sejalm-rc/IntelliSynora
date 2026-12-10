import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Layout from "./components/Layout";
import PageTransition from "./components/PageTransition";

import Home from "./pages/Home";
import About from "./pages/About";
import ConferenceTracks from "./pages/ConferenceTracks";
import SubmitPaper from "./pages/SubmitPaper";
import Committee from "./pages/Committee";
import CallForPapers from "./pages/CallForPapers";
import Registration from "./pages/Registration";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// To add a page: create it in /pages, import it above and add one <Route> below.
const pages = [
  { path: "/", element: <Home /> },
  { path: "/about", title: "About", description: "About IntelliSynora 2027, the International Conference on Artificial Intelligence and Machine Learning.", element: <About /> },
  { path: "/conference-tracks", title: "Conference Tracks", description: "Eight research tracks covering AI, machine learning, generative AI, NLP, vision, robotics and more.", element: <ConferenceTracks /> },
  { path: "/committee", title: "Organizing Committee", description: "The organizing and technical program committee of IntelliSynora 2027.", element: <Committee /> },
  { path: "/call-for-papers", title: "Call for Papers", description: "Submit original research to IntelliSynora 2027. Read the guidelines, review process and important dates.", element: <CallForPapers /> },
  { path: "/registration", title: "Registration", description: "Registration categories and participation details for IntelliSynora 2027.", element: <Registration /> },
  { path: "/contact", title: "Contact Us", description: "Contact the IntelliSynora 2027 organizing team.", element: <Contact /> },
  { path: "/submit-paper", title: "Submit Your Paper", element: <SubmitPaper /> },
  { path: "*", title: "Page not found", element: <NotFound /> },
];

export default function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {pages.map((p) => (
            <Route
              key={p.path}
              path={p.path}
              element={<PageTransition title={p.title} description={p.description}>{p.element}</PageTransition>}
            />
          ))}
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}