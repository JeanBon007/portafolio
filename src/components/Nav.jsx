import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";

export default function Nav({ secciones }) {
  const [activa, setActiva] = useState("");
  const [abierto, setAbierto] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const medir = () => {
      const linea = innerHeight * 0.45;
      let actual = "";
      for (const [id] of secciones) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= linea) actual = id;
      }
      setActiva(actual);
    };
    medir();
    addEventListener("scroll", medir, { passive: true });
    addEventListener("resize", medir);
    return () => {
      removeEventListener("scroll", medir);
      removeEventListener("resize", medir);
    };
  }, []);

  useEffect(() => {
    const cerrar = (e) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", cerrar);
    return () => removeEventListener("keydown", cerrar);
  }, []);

  return (
    <header className="nav">
      <a className="logo" href="#inicio" aria-label="JPBN, ir al inicio">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" />
          <path d="m7 8 3.5 3.5L7 15M13 15h4" />
        </svg>
        JPBN
      </a>
      <button
        className="menu"
        aria-expanded={abierto}
        aria-controls="enlaces"
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? "Cerrar" : "Menú"}
      </button>
      <nav id="enlaces" className={abierto ? "abierto" : ""} aria-label="Secciones">
        {secciones.map(([id, nombre]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activa === id ? "true" : undefined}
            onClick={() => setAbierto(false)}
          >
            {activa === id && (
              <motion.span
                className="marca"
                layoutId="marca"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span>{nombre}</span>
          </a>
        ))}
      </nav>
      <motion.i className="avance" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  );
}
