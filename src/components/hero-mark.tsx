'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function HeroMark() {
  const reduce = useReducedMotion();

  const initial = reduce ? false : { pathLength: 0, opacity: 0 };
  const animate = { pathLength: 1, opacity: 1 };
  const transition = (delay: number) => ({ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] });

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden
      className="mx-auto h-auto w-full max-w-[300px] lg:max-w-[340px]"
    >
      <motion.rect
        x="20"
        y="20"
        width="220"
        height="220"
        rx="18"
        stroke="rgba(213,208,189,0.18)"
        initial={initial}
        animate={animate}
        transition={transition(0)}
      />
      <motion.rect
        x="44"
        y="44"
        width="172"
        height="172"
        rx="12"
        stroke="#A2A88D"
        strokeOpacity="0.85"
        initial={initial}
        animate={animate}
        transition={transition(0.2)}
      />
      <motion.rect
        x="68"
        y="68"
        width="124"
        height="124"
        rx="8"
        stroke="rgba(213,208,189,0.28)"
        initial={initial}
        animate={animate}
        transition={transition(0.4)}
      />
      <motion.line
        x1="68"
        y1="192"
        x2="192"
        y2="68"
        stroke="#D5D0BD"
        strokeOpacity="0.5"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={animate}
        transition={transition(0.7)}
      />
      <motion.rect
        x="122"
        y="122"
        width="16"
        height="16"
        fill="#A2A88D"
        style={{ transformOrigin: '130px 130px' }}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.5, ease: 'easeOut' }}
      />
    </svg>
  );
}
