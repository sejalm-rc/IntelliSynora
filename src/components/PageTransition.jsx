import { useEffect } from "react";
import { motion } from "framer-motion";

// Wraps every page: fade transition + sets the browser tab title and description.
export default function PageTransition({ title, description, children }) {
  useEffect(() => {
    document.title = title
      ? `${title} | IntelliSynora 2027`
      : "IntelliSynora 2027 | International Conference on AI and Machine Learning";
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
