"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = ["AI ENGINEER", "NLP / RAG SYSTEMS", "SPEECH / LANGUAGE AI"];

export default function RoleTicker() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <span aria-hidden="true" className="role-ticker">
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          initial={{ opacity: 0, y: 8 }}
          key={roles[index]}
          transition={{ duration: 0.3 }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
