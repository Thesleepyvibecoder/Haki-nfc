import { useEffect, useState } from "react";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";

import "./Navbar.css";
import { navLinks } from "../constants";
import HakiMark from "./haki/HakiMark";

// A nav target is either a <section id> itself or the hash-span that
// SectionWrapper puts inside its <section>.
const sectionFor = (id) => {
  const el = document.getElementById(id);
  if (!el) return null;
  return el.tagName === "SECTION" ? el : el.parentElement;
};

const Navbar = () => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (window.innerHeight + y >= document.body.offsetHeight - 50) {
        setActive(navLinks[navLinks.length - 1].id);
        return;
      }

      let current = "";
      for (const nav of navLinks) {
        const section = sectionFor(nav.id);
        // Page position, independent of which element is the offsetParent.
        const top = section ? section.getBoundingClientRect().top + y : Infinity;
        if (y >= top - 120) current = nav.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`hk-nav ${scrolled || open ? "is-solid" : ""}`}>
      <nav className="hk-nav__inner" aria-label="Main">
        <a
          href="#top"
          className="hk-nav__brand"
          onClick={() => {
            setOpen(false);
          }}
        >
          <HakiMark size={34} />
          <span>Haki</span>
        </a>

        <ul className="hk-nav__links">
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                className={active === nav.id ? "is-active" : ""}
                aria-current={active === nav.id ? "true" : undefined}
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hk-btn hk-btn--primary hk-nav__cta">
          Get Haki
        </a>

        <button
          type="button"
          className="hk-nav__toggle"
          aria-expanded={open}
          aria-controls="hk-nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX /> : <HiOutlineMenuAlt4 />}
        </button>
      </nav>

      <div id="hk-nav-menu" className={`hk-nav__menu ${open ? "is-open" : ""}`}>
        <ul>
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a href={`#${nav.id}`} onClick={() => setOpen(false)}>
                {nav.title}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hk-btn hk-btn--primary"
          onClick={() => setOpen(false)}
        >
          Get Haki
        </a>
      </div>
    </header>
  );
};

export default Navbar;
