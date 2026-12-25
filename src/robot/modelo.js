import * as THREE from "three";

const malla = (geo, mat, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  return m;
};

// Pantalla de la cara: se dibuja en un canvas y se usa como luz emisiva.
function crearCara() {
  const lienzo = document.createElement("canvas");
  lienzo.width = lienzo.height = 512;
  const c = lienzo.getContext("2d");
  const textura = new THREE.CanvasTexture(lienzo);
  textura.colorSpace = THREE.SRGBColorSpace;
  let previo = "";

  // abre: 0 a 1 (parpadeo). feliz: 0 ojos redondos, 1 ojos en arco. dx, dy: mirada.
  const dibujar = (abre, feliz, dx, dy) => {
    const clave = [abre, feliz, dx, dy].map((v) => v.toFixed(2)).join();
    if (clave === previo) return;
    previo = clave;
    c.fillStyle = "#000";
    c.fillRect(0, 0, 512, 512);
    c.strokeStyle = c.fillStyle = "#fff";
    c.lineCap = "round";
    c.shadowColor = "#fff";
    c.shadowBlur = 18;
    c.lineWidth = 17;
    const mx = 256 + dx * 34;
    const my = 236 + dy * 26;
    for (const lado of [-1, 1]) {
      const x = mx + lado * 84;
      c.beginPath();
      if (abre < 0.25) {
        c.moveTo(x - 32, my);
        c.lineTo(x + 32, my);
        c.stroke();
      } else if (feliz > 0.5) {
        c.ellipse(x, my + 22, 34, 50 * abre, 0, Math.PI, 0);
        c.stroke();
      } else {
        c.ellipse(x, my, 25, 38 * abre, 0, 0, Math.PI * 2);
        c.fill();
      }
    }
    c.beginPath();
    c.ellipse(mx, my + 66, 46, 20 + feliz * 14, 0, 0.12 * Math.PI, 0.88 * Math.PI);
    c.stroke();
    textura.needsUpdate = true;
  };
  dibujar(1, 1, 0, 0);
  return { textura, dibujar };
}

export function crearModelo() {
  const cuerpo = new THREE.MeshPhysicalMaterial({
    color: "#23252c",
    roughness: 0.34,
    metalness: 0.25,
    clearcoat: 0.7,
    clearcoatRoughness: 0.25,
  });
  const oscuro = new THREE.MeshStandardMaterial({ color: "#0b0c10", roughness: 0.42, metalness: 0.4 });
  const luz = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
  const cara = crearCara();
  const pantalla = new THREE.MeshPhysicalMaterial({
    color: "#050507",
    roughness: 0.16,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    emissive: "#ffffff",
    emissiveMap: cara.textura,
    emissiveIntensity: 1.5,
    envMapIntensity: 0.3,
  });

  const raiz = new THREE.Group();

  // Cabeza
  const cabeza = new THREE.Group();
  cabeza.position.y = 0.92;
  const casco = new THREE.Group();
  casco.scale.set(1.08, 0.95, 0.98);
  casco.add(malla(new THREE.SphereGeometry(1, 64, 48), cuerpo));

  const ANGULO = 0.88;
  const visor = new THREE.SphereGeometry(1.012, 64, 32, 0, Math.PI * 2, 0, ANGULO);
  visor.rotateX(Math.PI / 2);
  const pos = visor.attributes.position;
  const radio = 1.012 * Math.sin(ANGULO);
  for (let i = 0; i < pos.count; i++) {
    visor.attributes.uv.setXY(i, 0.5 + pos.getX(i) / radio / 2, 0.5 + pos.getY(i) / radio / 2);
  }
  casco.add(malla(visor, pantalla));
  casco.add(malla(new THREE.TorusGeometry(radio, 0.035, 20, 96), oscuro, 0, 0, Math.cos(ANGULO)));
  cabeza.add(casco);
  for (const lado of [-1, 1]) {
    const oreja = new THREE.Group();
    oreja.position.x = lado * 1.06;
    oreja.rotation.y = (lado * Math.PI) / 2;
    const disco = malla(new THREE.CylinderGeometry(0.33, 0.37, 0.17, 48), cuerpo);
    disco.rotation.x = Math.PI / 2;
    oreja.add(disco, malla(new THREE.TorusGeometry(0.29, 0.042, 16, 64), luz, 0, 0, 0.085));
    cabeza.add(oreja);
  }

  // Torso
  const torso = new THREE.Group();
  const perfil = [
    [0, -1.72], [0.16, -1.69], [0.36, -1.55], [0.56, -1.3], [0.7, -0.98],
    [0.75, -0.66], [0.72, -0.38], [0.6, -0.17], [0.38, -0.06], [0, -0.03],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const curva = new THREE.SplineCurve(perfil).getPoints(60).map((p) => p.setX(Math.max(0, p.x)));
  const tronco = malla(new THREE.LatheGeometry(curva, 64), cuerpo);
  tronco.scale.z = 0.86;
  const anillo = malla(new THREE.TorusGeometry(0.17, 0.045, 20, 64), luz, 0, -0.66, 0.655);
  torso.add(tronco, anillo, malla(new THREE.CylinderGeometry(0.2, 0.26, 0.24, 32), oscuro, 0, 0.02, 0));

  // Brazos: hombro > codo > mano
  const brazos = [-1, 1].map((lado) => {
    const hombro = new THREE.Group();
    hombro.position.set(lado * 0.8, -0.34, 0);
    hombro.add(
      malla(new THREE.SphereGeometry(0.21, 32, 24), cuerpo),
      malla(new THREE.CapsuleGeometry(0.1, 0.34, 10, 24), oscuro, 0, -0.3, 0),
    );
    const codo = new THREE.Group();
    codo.position.y = -0.56;
    codo.add(malla(new THREE.CapsuleGeometry(0.17, 0.26, 12, 32), cuerpo, 0, -0.18, 0));
    const mano = new THREE.Group();
    mano.position.y = -0.5;
    mano.add(malla(new THREE.SphereGeometry(0.12, 24, 18), oscuro));
    for (let d = -1; d <= 1; d++) {
      const dedo = malla(new THREE.CapsuleGeometry(0.042, 0.14, 8, 14), oscuro, d * 0.075, -0.15, 0.02);
      dedo.rotation.z = d * 0.24;
      mano.add(dedo);
    }
    const pulgar = malla(new THREE.CapsuleGeometry(0.042, 0.1, 8, 14), oscuro, -lado * 0.13, -0.05, 0.05);
    pulgar.rotation.z = -lado * 0.9;
    mano.add(pulgar);
    codo.add(mano);
    hombro.add(codo);
    torso.add(hombro);
    return { hombro, codo, lado };
  });

  raiz.add(cabeza, torso);
  return { raiz, cabeza, torso, brazos, cara };
}
