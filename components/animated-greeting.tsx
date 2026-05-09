"use client";

import { motion } from "motion/react";

const TEXT = "Hello Tiffany!";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.08,
    },
  },
};

const letterVariants = {
  hidden: { y: 120, opacity: 0, rotate: -15 },
  visible: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 12 },
  },
};

export default function AnimatedGreeting() {
  return (
    <motion.h1
      aria-label={TEXT}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="text-[clamp(3.5rem,13vw,14rem)] font-black italic leading-[1.15] tracking-tight text-center px-8 py-16 select-none whitespace-nowrap"
    >
      {Array.from(TEXT).map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden="true"
          variants={letterVariants}
          className="inline-block"
          style={{ transformOrigin: "50% 100%" }}
        >
          <motion.span
            className="inline-block text-pink-200"
            style={{
              filter: "drop-shadow(0 0 30px rgba(236,72,153,0.6))",
            }}
            animate={{ y: [0, -18, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut",
            }}
          >
            {char === " " ? " " : char}
          </motion.span>
        </motion.span>
      ))}
    </motion.h1>
  );
}
