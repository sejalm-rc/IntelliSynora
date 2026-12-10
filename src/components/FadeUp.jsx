import { motion } from "framer-motion";

// Reusable variants. Import them anywhere you need staggered children.
export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const offsets = {
  up: { x: 0, y: 24 },
  left: { x: -32, y: 0 }, // enters from the left
  right: { x: 32, y: 0 }, // enters from the right
};

// Fades content in once when it scrolls into view.
export default function FadeUp({ children, direction = "up", delay = 0, className = "" }) {
  const { x, y } = offsets[direction];
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
