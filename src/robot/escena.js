import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { crearModelo } from "./modelo";

// Dónde se coloca el robot en cada sección: x, y en fracción de la pantalla
// (0,0 es el centro), alto en fracción del alto, giro en radianes.
const LUGARES = {
  inicio: { x: 0.24, y: -0.03, alto: 0.7, giro: -0.22 },
  perfil: { x: 0.29, y: -0.04, alto: 0.66, giro: -0.4 },
  experiencia: { x: 0.33, y: -0.04, alto: 0.52, giro: -0.6 },
  oculto: { x: 0.36, y: -1.1, alto: 0.5, giro: 0 },
  contacto: { x: 0.25, y: -0.03, alto: 0.72, giro: -0.25, saluda: true },
};
const LUGARES_MOVIL = {
  inicio: { x: 0, y: -0.27, alto: 0.38, giro: 0 },
  perfil: { x: 0, y: -1, alto: 0.38, giro: 0 },
  experiencia: { x: 0, y: -1, alto: 0.38, giro: 0 },
  oculto: { x: 0, y: -1, alto: 0.38, giro: 0 },
  contacto: { x: 0, y: -0.24, alto: 0.4, giro: 0, saluda: true },
};
const ALTO_MODELO = 3.75;

const suave = (actual, meta, rapidez, dt) =>
  actual + (meta - actual) * (1 - Math.exp(-rapidez * dt));

export function crearRobot(contenedor) {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const render = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  render.toneMapping = THREE.ACESFilmicToneMapping;
  render.toneMappingExposure = 1.15;
  contenedor.append(render.domElement);

  const escena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(render);
  const cuarto = new RoomEnvironment();
  const entorno = pmrem.fromScene(cuarto, 0.04);
  escena.environment = entorno.texture;
  escena.environmentIntensity = 0.5;
  const camara = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camara.position.z = 12;
  const altoVista = 2 * 12 * Math.tan(THREE.MathUtils.degToRad(14));

  for (const [color, fuerza, x, y, z] of [
    ["#ffffff", 2.2, -3, 5, 6],
    ["#7ffcff", 5, 5, 2, -4],
    ["#ffffff", 4, -5, 3, -4],
  ]) {
    const l = new THREE.DirectionalLight(color, fuerza);
    l.position.set(x, y, z);
    escena.add(l);
  }

  const { raiz, cabeza, torso, brazos, cara } = crearModelo();
  escena.add(raiz);

  let ancho = 1;
  let alto = 1;
  let movil = false;
  const medir = () => {
    ancho = contenedor.clientWidth;
    alto = contenedor.clientHeight;
    movil = ancho < 820 || ancho < alto;
    render.setPixelRatio(Math.min(devicePixelRatio, 2));
    render.setSize(ancho, alto);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
  };
  medir();

  const lugar = () => {
    const tabla = movil ? LUGARES_MOVIL : LUGARES;
    let nombre = "inicio";
    for (const el of document.querySelectorAll("[data-robot]")) {
      // En contacto espera a que el fondo cubra la pantalla para no tapar lo anterior.
      const linea = el.dataset.robot === "contacto" ? 0.25 : 0.55;
      if (el.getBoundingClientRect().top <= innerHeight * linea) nombre = el.dataset.robot;
    }
    return tabla[nombre];
  };

  const raton = { x: 0, y: 0, visto: -10 };
  const estado = { x: 0, y: -1.3, alto: 0.6, giro: 0.8, mx: 0, my: 0, saludo: 0, salto: 0 };
  let tiempo = 0;
  let parpadeo = 2.5;
  let saltoEn = -10;

  const mover = (e) => {
    raton.x = (e.clientX / innerWidth) * 2 - 1;
    raton.y = (e.clientY / innerHeight) * 2 - 1;
    raton.visto = tiempo;
  };
  const rayo = new THREE.Raycaster();
  const tocar = (e) => {
    if (e.target.closest("a, button")) return;
    const p = new THREE.Vector2((e.clientX / ancho) * 2 - 1, 1 - (e.clientY / alto) * 2);
    rayo.setFromCamera(p, camara);
    if (rayo.intersectObject(raiz, true).length && tiempo - saltoEn > 1.1) saltoEn = tiempo;
  };

  function pintar(dt) {
    tiempo += dt;
    const meta = lugar();
    const fijo = quieto.matches;
    const v = fijo ? 1e6 : 3.2;
    estado.x = suave(estado.x, meta.x, v, dt);
    estado.y = suave(estado.y, meta.y, v, dt);
    estado.alto = suave(estado.alto, meta.alto, v, dt);
    estado.giro = suave(estado.giro, meta.giro, v, dt);
    if (estado.y < -0.85) {
      if (render.domElement.style.visibility !== "hidden") {
        render.domElement.style.visibility = "hidden";
      }
      return;
    }
    render.domElement.style.visibility = "visible";

    const t = fijo ? 0 : tiempo;
    // Sin cursor (o si lleva rato quieto) el robot mira a su alrededor.
    const libre = tiempo - raton.visto > 4;
    const px = libre ? Math.sin(t * 0.6) * 0.35 : raton.x - estado.x * 2;
    const py = libre ? Math.sin(t * 0.43) * 0.15 : raton.y + estado.y * 2;
    estado.mx = suave(estado.mx, fijo ? 0 : THREE.MathUtils.clamp(px, -1.3, 1.3), 6, dt);
    estado.my = suave(estado.my, fijo ? 0 : THREE.MathUtils.clamp(py, -1, 1), 6, dt);

    const s = (tiempo - saltoEn) / 1.1;
    const enSalto = s >= 0 && s < 1;
    const arco = enSalto ? Math.sin(s * Math.PI) : 0;

    const escala = (estado.alto * altoVista) / ALTO_MODELO;
    raiz.scale.setScalar(escala);
    raiz.position.set(
      estado.x * altoVista * camara.aspect,
      estado.y * altoVista + Math.sin(t * 1.5) * 0.07 + arco * 0.45,
      0,
    );
    // La cadencia del viaje inclina el cuerpo hacia donde se mueve.
    raiz.rotation.z = THREE.MathUtils.clamp((estado.x - meta.x) * 0.9, -0.35, 0.35);
    raiz.rotation.y = enSalto ? (1 - (1 - s) ** 3) * Math.PI * 2 : 0;

    const mirar = libre || movil ? 0.4 : 0;
    torso.rotation.y = estado.giro * (1 - mirar) + estado.mx * 0.3;
    cabeza.rotation.y = estado.giro * 0.4 * (1 - mirar) + estado.mx * 0.62;
    cabeza.rotation.x = estado.my * 0.34;
    cabeza.rotation.z = Math.sin(t * 0.8) * 0.04;

    const saluda = meta.saluda || t < 3.4 || enSalto;
    estado.saludo = suave(estado.saludo, saluda && !(fijo && !meta.saluda) ? 1 : 0, 5, dt);
    for (const { hombro, codo, lado } of brazos) {
      const alza = lado > 0 ? estado.saludo : enSalto ? arco : 0;
      hombro.rotation.z = lado * (0.16 + Math.sin(t * 1.5 + lado) * 0.05 + alza * 1.75);
      hombro.rotation.x = Math.sin(t * 1.2 + lado) * 0.08;
      codo.rotation.z = lado * (-0.12 + alza * (0.95 + Math.sin(t * 9) * 0.32));
      codo.rotation.x = -0.25 * (1 - alza);
    }

    if (tiempo > parpadeo + 0.16) parpadeo = tiempo + 1.8 + Math.random() * 3.4;
    const abre = !fijo && tiempo > parpadeo ? Math.abs((tiempo - parpadeo) / 0.08 - 1) : 1;
    const feliz = estado.saludo > 0.4 || libre || fijo ? 1 : 0;
    cara.dibujar(abre, feliz, estado.mx * 0.7, estado.my * 0.7);
    render.render(escena, camara);
  }

  let cuadro = 0;
  let antes = performance.now();
  const ciclo = (ahora) => {
    pintar(THREE.MathUtils.clamp((ahora - antes) / 1000, 0, 0.05));
    antes = ahora;
    cuadro = requestAnimationFrame(ciclo);
  };
  cuadro = requestAnimationFrame(ciclo);

  const ajuste = new ResizeObserver(medir);
  ajuste.observe(contenedor);
  addEventListener("pointermove", mover, { passive: true });
  addEventListener("click", tocar);

  return () => {
    cancelAnimationFrame(cuadro);
    ajuste.disconnect();
    removeEventListener("pointermove", mover);
    removeEventListener("click", tocar);
    escena.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    cuarto.dispose();
    cara.textura.dispose();
    entorno.dispose();
    pmrem.dispose();
    render.dispose();
    render.domElement.remove();
  };
}
