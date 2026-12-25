import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export default function Experiencia({ items }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <section id="experiencia" className="experiencia" data-robot="experiencia">
      <div className="ancho">
        <h2>Experiencia</h2>
        <ol ref={ref}>
          <motion.i className="riel" style={{ scaleY }} aria-hidden="true" />
          {items.map((e, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0.12, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -38% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.i
                className="nodo"
                aria-hidden="true"
                initial={{ scale: 0.4 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                transition={{ type: "spring", stiffness: 380, damping: 14 }}
              />
              <p className="periodo">{e.periodo}</p>
              <h3>{e.puesto}</h3>
              <p className="empresa">{e.empresa}</p>
              {e.resumen && <p>{e.resumen}</p>}
              {e.proyectos?.map((p) => (
                <motion.div
                  className="proyecto"
                  key={p.nombre}
                  initial={{ opacity: 0.12, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h4>{p.nombre}</h4>
                  <ul>
                    {p.logros.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              {e.tecnologias?.length > 0 && (
                <p className="tecnologias">{e.tecnologias.join(", ")}</p>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
