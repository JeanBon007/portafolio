import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

function Fila({ area, items, i }) {
  const ref = useRef(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 72%"] });
  const x = useTransform(scrollYProgress, [0, 1], [i % 2 ? "28%" : "14%", "0%"]);
  return (
    <div className="fila" ref={ref}>
      <h3>{area}</h3>
      <motion.ul style={quieto ? undefined : { x }}>
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </motion.ul>
    </div>
  );
}

export default function Habilidades({ grupos }) {
  return (
    <section id="habilidades" className="habilidades" data-robot="oculto">
      <div className="ancho">
        <h2>Habilidades</h2>
        {grupos.map((g, i) => (
          <Fila key={g.area} {...g} i={i} />
        ))}
      </div>
    </section>
  );
}
