import { motion } from "motion/react";

// Las tarjetas salen de un mazo y se reparten en su lugar.
export default function Certificados({ items }) {
  return (
    <section id="certificados" className="certificados" data-robot="oculto">
      <div className="ancho">
        <h2>Certificados</h2>
        <ul>
          {items.map((c, i) => {
            const Caja = c.url ? "a" : "div";
            return (
              <motion.li
                key={c.nombre + i}
                initial={{ opacity: 0, y: 140, x: (1 - (i % 3)) * 90, rotate: (1 - (i % 3)) * -9 }}
                whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px 60px 0px" }}
                transition={{ type: "spring", stiffness: 120, damping: 17, delay: (i % 3) * 0.09 }}
              >
                <Caja
                  className="certificado"
                  {...(c.url && { href: c.url, target: "_blank", rel: "noreferrer" })}
                >
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <circle cx="24" cy="24" r="21" />
                    <path d="m15 25 6.5 6.5L34 18" pathLength="1" />
                  </svg>
                  <h3>{c.nombre}</h3>
                  <p>{c.emisor}</p>
                  <p>{c.fecha}</p>
                  {c.id && <p>ID {c.id}</p>}
                  {c.aptitudes?.length > 0 && (
                    <p className="aptitudes">{c.aptitudes.join(", ")}</p>
                  )}
                  {c.url && <p className="ver">Ver credencial</p>}
                </Caja>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
