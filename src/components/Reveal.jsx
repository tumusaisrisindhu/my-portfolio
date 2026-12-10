import { motion, useReducedMotion } from "framer-motion";

const elements = { div: motion.div, li: motion.li };
const easeOut = [0.22, 1, 0.36, 1];

export default function Reveal({ as = "div", children, className, delay = 0, distance = 24 }) {
  const reduceMotion = useReducedMotion();
  const Element = elements[as];

  return (
    <Element
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: easeOut }}
    >
      {children}
    </Element>
  );
}
