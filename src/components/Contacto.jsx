import Enlaces from "./Enlaces";

export default function Contacto({ datos }) {
  return (
    <footer id="contacto" className="contacto" data-robot="contacto">
      <div className="ancho">
        <h2>Hablemos</h2>
        <Enlaces contacto={datos.contacto} />
        <p>
          {datos.nombre.join(" ")}, {datos.ubicacion}
        </p>
      </div>
    </footer>
  );
}
