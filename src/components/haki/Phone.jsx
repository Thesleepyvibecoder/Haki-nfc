/**
 * Phone frame plus the two screens used in the tap story.
 * Sizes inside the phone use container units (cqw), so the
 * screen scales with whatever width the phone is given.
 */
import { AnimatePresence, motion } from "framer-motion";
import "./haki.css";

export const Phone = ({ children, className = "" }) => (
  <div className={`hk-phone ${className}`}>
    <div className="hk-phone__body">
      <div className="hk-phone__screen">
        <span className="hk-phone__notch" aria-hidden="true" />
        {children}
      </div>
    </div>
  </div>
);

const Waves = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M18 16a12 12 0 0 1 0 16" />
    <path d="M25 10a20 20 0 0 1 0 28" opacity="0.75" />
    <path d="M32 4a28 28 0 0 1 0 40" opacity="0.5" />
  </svg>
);

const StarIcon = ({ filled, delay, animate }) => (
  <motion.svg
    viewBox="0 0 24 24"
    initial={animate ? { scale: 0.4, opacity: 0 } : false}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
  >
    <path
      d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.3l-6.1 3.4 1.5-6.7-5.1-4.6 6.8-.7z"
      fill={filled ? "var(--color-gold)" : "var(--color-stone)"}
    />
  </motion.svg>
);

export const LockScreen = () => (
  <div className="hk-screen hk-screen--lock">
    <div className="hk-lock__time">9:41</div>
    <div className="hk-lock__date">Saturday, 12 December</div>
    <div className="hk-lock__hint">
      <Waves />
      <span>Hold near the stand</span>
    </div>
  </div>
);

export const ReviewScreen = ({ business, animate = true }) => (
  <div className="hk-screen hk-screen--review">
    <div className="hk-review__label">
      <i aria-hidden="true" /> Google review
    </div>
    <p className="hk-review__name">{business.name}</p>
    <p className="hk-review__place">{business.place}</p>
    <p className="hk-review__prompt">How was your visit?</p>
    <div className="hk-review__stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} filled delay={0.15 + i * 0.08} animate={animate} />
      ))}
    </div>
    <div className="hk-review__box">{business.review}</div>
    <div className="hk-review__post">Post review</div>
    <div className="hk-review__foot">Opened by Haki in one tap</div>
  </div>
);

/** Cross-fades between the lock screen and the review screen. */
export const TapScreens = ({ open, business, animate = true }) => (
  <AnimatePresence initial={false} mode="sync">
    <motion.div
      key={open ? "review" : "lock"}
      style={{ position: "absolute", inset: 0 }}
      initial={animate ? { opacity: 0, y: open ? 18 : 0 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {open ? <ReviewScreen business={business} animate={animate} /> : <LockScreen />}
    </motion.div>
  </AnimatePresence>
);
