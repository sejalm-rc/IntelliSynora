import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const styles = {
  primary: "bg-primary text-white hover:bg-primary-dark border border-primary hover:border-primary-dark",
  outline: "bg-white text-primary border border-primary hover:bg-mist",
  teal: "bg-teal text-white hover:bg-teal-dark border border-teal hover:border-teal-dark",
};

const sizes = {
  md: "px-5 py-2.5 text-[15px]",
  lg: "px-6 py-3 text-base",
};

// Usage:
//   <Button to="/registration">Register Now</Button>       -> internal page
//   <Button href="https://...">Open</Button>               -> external link
//   <Button onClick={fn}>Click</Button>                    -> normal button
export default function Button({
  to, href, onClick, type = "button", variant = "primary", size = "md",
  className = "", disabled = false, children,
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors ${styles[variant]} ${sizes[size]} ${
    disabled ? "pointer-events-none opacity-50" : ""
  } ${className}`;

  let element;
  if (to) {
    element = <Link to={to} className={classes}>{children}</Link>;
  } else if (href) {
    element = <a href={href} target="_blank" rel="noreferrer" className={classes}>{children}</a>;
  } else {
    element = <button type={type} onClick={onClick} disabled={disabled} className={classes}>{children}</button>;
  }

  return (
    <motion.span whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className={className.includes("w-full") ? "block" : "inline-block"}>
      {element}
    </motion.span>
  );
}
