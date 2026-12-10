import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const greetings = [
  { text: "Hello!", lang: "en" },
  { text: "Bonjour!", lang: "fr" },
  { text: "Hola!", lang: "es" },
  { text: "Namaste!", lang: "hi-Latn" },
];

export default function HelloIntro({ onFinish }) {
  const [index, setIndex] = useState(0);
  const greeting = greetings[index];
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (index === greetings.length - 1) onFinish();
      else setIndex(index + 1);
    }, 400);

    return () => window.clearTimeout(timer);
  }, [index, onFinish]);

  return (
    <motion.div className="hello-intro" exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.24 }}>
      <span className="sr-only" role="status">Opening portfolio</span>
      {reduceMotion ? <span aria-hidden="true" lang={greeting.lang}>{greeting.text}</span> : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            aria-hidden="true"
            key={greeting.lang}
            lang={greeting.lang}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.13 }}
          >
            {greeting.text}
          </motion.span>
        </AnimatePresence>
      )}
    </motion.div>
  );
}
