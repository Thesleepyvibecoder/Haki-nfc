import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";

import "./Hero.css";
import { demoBusiness, whatsappHref } from "../constants";
import TapStage from "./haki/TapStage";

const facts = [
  "No app to install",
  "Works on modern iPhone and Android phones",
  "QR code on every product for older phones",
];

const Hero = () => {
  const reduce = useReducedMotion();
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="top" className="hk-hero">
      <div className="hk-hero__inner">
        <div className="hk-hero__head">
          <motion.h1 className="hk-display hk-hero__title" {...rise(0.05)}>
            Put your business one tap away.
          </motion.h1>

          <motion.div className="hk-hero__side" {...rise(0.15)}>
            <p className="hk-hero__sub">
              Google review stands, smart business cards, digital profiles and
              menus that open your business on any customer&rsquo;s phone.
            </p>
            <div className="hk-hero__actions">
              <a href="#products" className="hk-btn hk-btn--primary">
                Find your product <HiArrowDown aria-hidden="true" />
              </a>
              <a
                href={whatsappHref("Hi Haki, I'd like to know more about your products.")}
                className="hk-btn hk-btn--ghost"
                target={whatsappHref().startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <FaWhatsapp aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div {...rise(0.25)}>
          <TapStage variant="hero" business={demoBusiness} label="Tap again" />
        </motion.div>

        <ul className="hk-hero__facts">
          {facts.map((f) => (
            <li key={f}>
              <span aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Hero;
