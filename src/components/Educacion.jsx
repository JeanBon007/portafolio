import { motion } from "motion/react";

export default function Educacion({ items }) {
  return (
    <section id="educacion" className="educacion" data-robot="oculto">
      <div className="ancho">
        <h2>Educación</h2>
        {items.map((e, i) => (
          <motion.article
            key={i}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3>{e.titulo}</h3>
            <p>{e.escuela}</p>
            <p>{e.periodo}</p>
            {e.detalle && <p>{e.detalle}</p>}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
