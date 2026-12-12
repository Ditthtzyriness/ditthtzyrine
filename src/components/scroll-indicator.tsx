'use client';

import { motion, useReducedMotion } from 'framer-motion';

export function ScrollIndicator({ label = 'Scroll' }: { label?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className="flex items-center gap-3" aria-hidden>
      <span className="label-muted text-[10px]">{label}</span>
      <span className="relative h-10 w-px overflow-hidden bg-[rgba(213,208,189,0.12)]">
        {!reduce && (
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-olive"
            initial={{ y: '-100%' }}
            animate={{ y: '220%' }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </span>
    </div>
  );
}
