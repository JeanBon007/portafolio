import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Enlaces from "./Enlaces";

const salida = [0.16, 1, 0.3, 1];

function Nombre({ lineas }) {
  let n = 0;
  return (
    <h1 aria-label={lineas.join(" ")}>
      {lineas.map((linea) => (
        <span className="linea" key={linea} aria-hidden="true">
          {[...linea].map((letra, i) => (
            <motion.span
              key={i}
              className="letra"
              initial={{ y: "115%", rotate: 8 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.9, ease: salida, delay: 0.1 + n++ * 0.028 }}
            >
              {letra === " " ? "\u00a0" : letra}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
}

function Roles({ roles }) {
  const quieto = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (quieto) return;
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, [quieto, roles.length]);

  if (quieto) return <p className="roles">{roles.join(", ")}</p>;
  return (
    <p className="roles">
      <span className="oculto">{roles.join(", ")}</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.6, ease: salida }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}

function Palabra({ progreso, desde, children }) {
  const opacity = useTransform(progreso, [desde, desde + 0.06], [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

function Presentacion({ datos }) {
  return (
    <>
      <Nombre lineas={datos.nombre} />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: salida, delay: 0.75 }}
      >
        <p className="titulo">{datos.titulo}</p>
        <Roles roles={datos.roles} />
        <Enlaces contacto={datos.contacto} />
        <p className="lugar">{datos.ubicacion}</p>
      </motion.div>
    </>
  );
}

// Al bajar, el disco detrás del robot crece hasta cubrir la pantalla
// y se convierte en el fondo de la sección Perfil.
export default function Portada({ datos }) {
  const quieto = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const escala = useTransform(p, [0.02, 0.36], [1, 7]);
  const textoY = useTransform(p, [0, 0.28], [0, -140]);
  const textoO = useTransform(p, [0.04, 0.24], [1, 0]);
  const textoV = useTransform(p, (v) => (v > 0.24 ? "hidden" : "visible"));
  const perfilO = useTransform(p, [0.2, 0.3], [0, 1]);
  const perfilY = useTransform(p, [0.2, 0.34], [70, 0]);
  const palabras = datos.perfil.split(" ");

  if (quieto) {
    return (
      <>
        <section className="portada fija" data-robot="inicio">
          <i className="disco" aria-hidden="true" />
          <div className="ancho presentacion">
            <Presentacion datos={datos} />
          </div>
        </section>
        <section id="perfil" className="perfil fija" data-robot="perfil">
          <div className="ancho">
            <h2>Perfil</h2>
            <p>{datos.perfil}</p>
          </div>
        </section>
      </>
    );
  }

  return (
    <section className="portada" ref={ref}>
      <i className="tramo" data-robot="inicio" />
      <i className="tramo segundo" data-robot="perfil" />
      <i id="perfil" className="ancla" />
      <div className="escena">
        <motion.i className="disco" style={{ scale: escala }} aria-hidden="true" />
        <motion.div
          className="ancho presentacion"
          style={{ y: textoY, opacity: textoO, visibility: textoV }}
        >
          <Presentacion datos={datos} />
        </motion.div>
        <motion.div className="ancho perfil" style={{ opacity: perfilO, y: perfilY }}>
          <h2>Perfil</h2>
          <p>
            {palabras.map((w, i) => (
              <Palabra key={i} progreso={p} desde={0.28 + (i / palabras.length) * 0.36}>
                {w}
              </Palabra>
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
