import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Drives the signature tap: rest → reach (phone moves to the stand)
 * → tap (ripple fires) → open (phone returns showing the screen).
 *
 * - `autoPlay`: start once on mount (or when `start` flips true).
 * - Reduced motion: jumps straight to the opened state, no ripple.
 */
const TIMING = { reach: 700, tap: 450, open: 0 };

export default function useTapSequence({ autoPlay = true, start = true, delay = 500 } = {}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(reduce ? "open" : "rest");
  const [fireKey, setFireKey] = useState(0);
  const timers = useRef([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = useCallback(
    (wait = 0) => {
      clear();
      if (reduce) {
        setPhase("open");
        return;
      }
      const at = (ms, fn) => timers.current.push(setTimeout(fn, ms));
      setPhase("rest");
      at(wait, () => setPhase("reach"));
      at(wait + TIMING.reach, () => {
        setPhase("tap");
        setFireKey((k) => k + 1);
      });
      at(wait + TIMING.reach + TIMING.tap, () => setPhase("open"));
    },
    [reduce]
  );

  useEffect(() => {
    if (autoPlay && start) play(delay);
    return clear;
  }, [autoPlay, start, delay, play]);

  const busy = phase === "reach" || phase === "tap";
  const replay = useCallback(() => {
    if (!busy) play(0);
  }, [busy, play]);

  return { phase, fireKey, replay, reduce, open: phase === "open" };
}
