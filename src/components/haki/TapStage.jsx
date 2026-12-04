/**
 * The signature Haki scene: a review stand on a counter and a phone
 * that reaches over, taps, and comes back showing the review page.
 * Used large in the hero and smaller in the product chapter.
 *
 * The phone's travel is measured from the real layout (not hard-coded),
 * so the tap lands on the stand's ring at every screen size.
 */
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

import ReviewStand, { RING_POS } from "./ReviewStand";
import { Phone, TapScreens } from "./Phone";
import useTapSequence from "./useTapSequence";
import "./TapStage.css";

const EASE = [0.22, 1, 0.36, 1];

const TapStage = ({ variant = "hero", business, autoStart = "mount", label }) => {
  const stageRef = useRef(null);
  const standRef = useRef(null);
  const phoneRef = useRef(null);
  const inView = useInView(stageRef, { once: true, amount: 0.45 });
  const start = autoStart === "mount" ? true : inView;

  const { phase, fireKey, replay, reduce, open } = useTapSequence({
    start,
    delay: autoStart === "mount" ? 700 : 250,
  });

  const [reach, setReach] = useState({ x: -200, y: -40 });

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const measure = () => {
      const s = standRef.current;
      const p = phoneRef.current;
      if (!s || !p) return;
      // offsetLeft/Top ignore transforms, so this is the phone's rest spot.
      const ringX = s.offsetLeft + s.offsetWidth * RING_POS.x;
      const ringY = s.offsetTop + s.offsetHeight * RING_POS.y;
      const antennaX = p.offsetLeft + p.offsetWidth * 0.5;
      // Phones read NFC near the top edge, so aim that point at the ring.
      const antennaY = p.offsetTop + p.offsetHeight * 0.12;
      setReach({ x: ringX - antennaX, y: ringY - antennaY });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const pose = {
    rest: { x: 0, y: 0, rotate: 5 },
    reach: { x: reach.x + 6, y: reach.y - 6, rotate: -24 },
    tap: { x: reach.x, y: reach.y, rotate: -24 },
    open: { x: 0, y: 0, rotate: 0 },
  }[phase];

  const onPointerEnter = (e) => {
    if (e.pointerType === "mouse") replay();
  };

  return (
    <div
      ref={stageRef}
      className={`hk-stage hk-stage--${variant}`}
      onPointerEnter={onPointerEnter}
      onClick={replay}
    >
      <div className="hk-stage__counter" aria-hidden="true" />

      <div ref={standRef} className="hk-stage__stand">
        <ReviewStand fireKey={reduce ? 0 : fireKey} />
      </div>

      <motion.div
        ref={phoneRef}
        className="hk-stage__phone"
        initial={false}
        animate={pose}
        transition={{
          duration: phase === "tap" ? 0.18 : 0.7,
          ease: EASE,
        }}
      >
        <Phone>
          <TapScreens open={open} business={business} animate={!reduce} />
        </Phone>
      </motion.div>

      <button
        type="button"
        className="hk-stage__replay"
        onClick={(e) => {
          e.stopPropagation();
          replay();
        }}
      >
        <span className="hk-stage__replay-dot" aria-hidden="true" />
        {label || "Tap again"}
      </button>
    </div>
  );
};

export default TapStage;
