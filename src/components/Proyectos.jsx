import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const salida = [0.16, 1, 0.3, 1];

function Proyecto({ p, inicial }) {
  const [abierto, setAbierto] = useState(inicial);
  const id = useId();
  return (
    <motion.li
      className={abierto ? "abierto" : ""}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.7, ease: salida }}
    >
      <h3>
        <button aria-expanded={abierto} aria-controls={id} onClick={() => setAbierto(!abierto)}>
          <span className="nombre">{p.nombre}</span>
          <span className="cuando">{p.periodo}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v16M4 12h16" />
          </svg>
        </button>
      </h3>
      <div id={id}>
        <AnimatePresence initial={false}>
          {abierto && (
            <motion.div
              className="detalle"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: salida }}
            >
              <div className="interior">
                <div>
                  <p className="rol">{p.rol}</p>
                  <p className="tecnologias">{p.tecnologias.join(", ")}</p>
                </div>
                <ul>
                  {p.logros.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export default function Proyectos({ items }) {
  return (
    <section id="proyectos" className="proyectos" data-robot="oculto">
      <div className="ancho">
        <h2>Proyectos</h2>
        <ul className="lista">
          {items.map((p, i) => (
            <Proyecto key={p.nombre} p={p} inicial={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
