import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { HiViewGrid } from "react-icons/hi";

import "./MobileBar.css";
import { phoneHref, whatsappHref } from "../constants";

/** Fixed thumb bar shown on phones only (hidden above 767px). */
const MobileBar = () => {
  const wa = whatsappHref("Hi Haki, I'd like to know more about your products.");

  return (
    <nav className="hk-thumbbar" aria-label="Quick actions">
      <a
        href={wa}
        className="hk-thumbbar__item hk-thumbbar__item--primary"
        target={wa.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
      >
        <FaWhatsapp aria-hidden="true" />
        WhatsApp
      </a>
      <a href={phoneHref()} className="hk-thumbbar__item">
        <FaPhoneAlt aria-hidden="true" />
        Call
      </a>
      <a href="#products" className="hk-thumbbar__item">
        <HiViewGrid aria-hidden="true" />
        Products
      </a>
    </nav>
  );
};

export default MobileBar;
