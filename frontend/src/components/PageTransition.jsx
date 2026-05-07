import { motion } from "framer-motion";

const PageTransition = ({ children, className = "" }) => (
  <motion.main
    initial={{ opacity: 0, y: 18 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.28, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.main>
);

export default PageTransition;
