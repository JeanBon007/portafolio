import { lazy, Suspense } from "react";
import datos from "./data/portafolio";
import Nav from "./components/Nav";
import Portada from "./components/Portada";
import Experiencia from "./components/Experiencia";
import Proyectos from "./components/Proyectos";
import Habilidades from "./components/Habilidades";
import Certificados from "./components/Certificados";
import Educacion from "./components/Educacion";
import Contacto from "./components/Contacto";

const Robot = lazy(() => import("./components/Robot"));

export default function App() {
  const secciones = [
    ["perfil", "Perfil", true],
    ["experiencia", "Experiencia", datos.experiencia.length > 0],
    ["proyectos", "Proyectos", datos.proyectos.length > 0],
    ["habilidades", "Habilidades", datos.habilidades.length > 0],
    ["certificados", "Certificados", datos.certificados.length > 0],
    ["educacion", "Educación", datos.educacion.length > 0],
    ["contacto", "Contacto", true],
  ].filter(([, , visible]) => visible);
  const hay = (id) => secciones.some(([s]) => s === id);

  return (
    <>
      <Nav secciones={secciones} />
      <Suspense fallback={null}>
        <Robot />
      </Suspense>
      <main id="inicio">
        <Portada datos={datos} />
        {hay("experiencia") && <Experiencia items={datos.experiencia} />}
        {hay("proyectos") && <Proyectos items={datos.proyectos} />}
        {hay("habilidades") && <Habilidades grupos={datos.habilidades} />}
        {hay("certificados") && <Certificados items={datos.certificados} />}
        {hay("educacion") && <Educacion items={datos.educacion} />}
      </main>
      <Contacto datos={datos} />
    </>
  );
}
