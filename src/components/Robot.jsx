import { useEffect, useRef } from "react";
import { crearRobot } from "../robot/escena";

export default function Robot() {
  const ref = useRef(null);
  useEffect(() => {
    try {
      return crearRobot(ref.current);
    } catch (error) {
      // Sin WebGL el sitio funciona igual, solo que sin robot.
      console.warn("Robot 3D no disponible:", error);
    }
  }, []);
  return <div ref={ref} className="robot" aria-hidden="true" />;
}
