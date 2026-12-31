import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export function mountScene(canvas) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 4;

  const key = new THREE.DirectionalLight(0xfff9ee, 2.4);
  key.position.set(-3, 5, 4);
  const rim = new THREE.DirectionalLight(0xcdeaff, 3);
  rim.position.set(3, 2, -2);
  scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x465781, 1.5));

  const blue = new THREE.MeshStandardMaterial({ color: 0x125aff, roughness: 0.24, metalness: 0.32 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffab09, roughness: 0.3, metalness: 0.45 });
  const loop = new THREE.Mesh(new THREE.TorusKnotGeometry(0.112, 0.038, 144, 20), blue);
  const stack = new THREE.Group();
  const tile = new RoundedBoxGeometry(0.23, 0.055, 0.23, 3, 0.018);
  for (let i = -1; i <= 1; i++) {
    const layer = new THREE.Mesh(tile, i === 0 ? blue : gold);
    layer.position.y = i * 0.085;
    stack.add(layer);
  }
  scene.add(loop, stack);

  const pointer = new THREE.Vector2();
  const offset = new THREE.Vector2();
  function track(event) {
    if (event.pointerType !== 'mouse') return;
    pointer.set(event.clientX / innerWidth - 0.5, 0.5 - event.clientY / innerHeight);
  }

  let frame, last = 0, time = 0;
  function animate(now) {
    frame = requestAnimationFrame(animate);
    if (now - last < 1000 / 45) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    offset.lerp(pointer, 1 - Math.exp(-4 * dt));
    loop.position.set(0.685 + offset.x * 0.08, 0.72 + Math.sin(time) * 0.035 + offset.y * 0.08, 0);
    loop.rotation.set(0.45 + offset.y, time * 0.29 + offset.x, time * 0.14);
    stack.position.set(-0.69 - offset.x * 0.06, -0.46 + Math.cos(time) * 0.032 - offset.y * 0.06, 0);
    stack.rotation.set(0.48 + offset.y * 0.4, 0.65 + time * 0.25, -0.2);
    stack.children[1].rotation.y = Math.sin(time * 0.85) * 0.48;
    renderer.render(scene, camera);
  }

  const resize = new ResizeObserver(() => {
    const size = Math.min(1024, Math.round(canvas.clientWidth * devicePixelRatio));
    renderer.setSize(size, size, false);
  });
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(animate);
  });
  resize.observe(canvas);
  visibility.observe(canvas);
  window.addEventListener('pointermove', track);

  return () => {
    window.removeEventListener('pointermove', track);
    visibility.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
    loop.geometry.dispose();
    tile.dispose();
    blue.dispose();
    gold.dispose();
    renderer.dispose();
  };
}
