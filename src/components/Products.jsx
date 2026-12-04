import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

import "./Products.css";
import { demoBusiness, products, whatsappHref } from "../constants";
import TapStage from "./haki/TapStage";

// Drawn scene for each product. A product appears on the page once its
// visual exists here; the rest are added chapter by chapter.
const visuals = {
  "tap-stand": () => (
    <TapStage variant="chapter" business={demoBusiness} autoStart="inView" label="Tap the stand" />
  ),
};

const Chapter = ({ product, index }) => {
  const reduce = useReducedMotion();
  const Visual = visuals[product.visual];
  const wa = whatsappHref(product.ask);
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <article
      className={`hk-chapter ${index % 2 ? "hk-chapter--flip" : ""}`}
      aria-labelledby={`${product.id}-title`}
    >
      <div className="hk-chapter__visual">
        <Visual />
      </div>

      <motion.div className="hk-chapter__copy" {...reveal}>
        <h3 id={`${product.id}-title`} className="hk-display hk-chapter__name">
          {product.name}
        </h3>
        <p className="hk-chapter__pitch">{product.pitch}</p>

        <dl className="hk-chapter__facts">
          <div>
            <dt>Opens</dt>
            <dd>{product.opens}</dd>
          </div>
          <div>
            <dt>Used at</dt>
            <dd>{product.usedAt}</dd>
          </div>
          <div>
            <dt>You get</dt>
            <dd>{product.gets}</dd>
          </div>
        </dl>

        <div className="hk-chapter__actions">
          <a
            href={wa}
            className="hk-btn hk-btn--primary"
            target={wa.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
          >
            <FaWhatsapp aria-hidden="true" /> Order on WhatsApp
          </a>
          <a href="#work" className="hk-chapter__link">
            How a tap works
          </a>
        </div>
      </motion.div>
    </article>
  );
};

const Products = () => {
  const ready = products.filter((p) => visuals[p.visual]);

  return (
    <section id="products" className="hk-products" aria-labelledby="products-title">
      <div className="hk-products__inner">
        <header className="hk-products__head">
          <h2 id="products-title" className="hk-display hk-products__title">
            Made to be tapped
          </h2>
          <p className="hk-products__intro">
            Each Haki product is a physical thing your customers touch, and a
            screen it opens on their phone.
          </p>
        </header>

        {ready.map((product, i) => (
          <Chapter key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Products;
