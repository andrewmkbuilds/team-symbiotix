import { motion, useReducedMotion } from "framer-motion";

/**
 * Scroll-triggered reveal used across the site: content fades and rises into
 * place once, and simply appears for visitors who ask for reduced motion.
 */
export default function Reveal({ children, delay = 0, y = 20, className, as = "div" }) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}