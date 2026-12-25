import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

// Botón que se inclina hacia el cursor.
function Iman({ children, ...props }) {
  const ref = useRef(null);
  const quieto = useReducedMotion();
  const muelle = { stiffness: 260, damping: 18 };
  const x = useSpring(useMotionValue(0), muelle);
  const y = useSpring(useMotionValue(0), muelle);
  const mover = (e) => {
    if (quieto || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const soltar = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.a
      ref={ref}
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      onPointerMove={mover}
      onPointerLeave={soltar}
      {...props}
    >
      {children}
    </motion.a>
  );
}

export default function Enlaces({ contacto }) {
  const fuera = { target: "_blank", rel: "noreferrer" };
  const lista = [
    contacto.correo && ["Escríbeme", `mailto:${contacto.correo}`],
    contacto.linkedin && ["LinkedIn", contacto.linkedin, fuera],
    contacto.github && ["GitHub", contacto.github, fuera],
    contacto.telefono && [contacto.telefono, `tel:${contacto.telefono.replace(/[^+\d]/g, "")}`],
  ].filter(Boolean);
  return (
    <div className="enlaces">
      {lista.map(([texto, href, extra], i) => (
        <Iman key={href} href={href} className={i ? "boton" : "boton lleno"} {...extra}>
          {texto}
        </Iman>
      ))}
    </div>
  );
}
