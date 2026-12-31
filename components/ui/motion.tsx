"use client";

import { domAnimation, LazyMotion, MotionConfig, useInView, useReducedMotion } from "framer-motion";
import { type ReactNode, type RefObject, useEffect, useState } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

/** Steps through `count` states while `ref` is on screen. Stops for good once the visitor takes over. */
export function useAutoplay(ref: RefObject<Element | null>, count: number, ms: number, start = 0) {
  const visible = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(start);
  const [paused, setPaused] = useState(false);
  const playing = visible && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearTimeout(t);
  }, [playing, index, count, ms]);

  const choose = (i: number) => {
    setPaused(true);
    setIndex(i);
  };
  return { index, choose, paused, setPaused, playing, reduced };
}
