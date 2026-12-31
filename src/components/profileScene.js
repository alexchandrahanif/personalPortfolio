import * as THREE from 'three';

export function mountScene(canvas) {
  const portrait = document.querySelector('.portrait-anchor').parentElement;
  const journey = document.querySelector('.journey');
  const orbit = journey.querySelector('.orbit');
  const contact = document.querySelector('#contact');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 1, 8000);
  const rig = new THREE.Group();
  scene.add(rig);

  const key = new THREE.DirectionalLight(0xffffff, 3);
  key.position.set(-3, 5, 4);
  const rim = new THREE.DirectionalLight(0x9ceaff, 5);
  rim.position.set(3, 2, -2);
  scene.add(key, rim, new THREE.HemisphereLight(0xffffff, 0x375391, 1.8));

  // Nested gimbals unfold around a polished knot as the camera approaches.
  const blue = new THREE.MeshStandardMaterial({ color: 0x176aff, roughness: .21, metalness: .45 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffae25, roughness: .25, metalness: .52 });
  const ice = new THREE.MeshStandardMaterial({ color: 0xb4eaff, roughness: .18, metalness: .6 });
  const core = new THREE.Mesh(new THREE.TorusKnotGeometry(.38, .134, 180, 24), blue);
  rig.add(core);
  const rings = [gold, ice, blue].map((material, i) => {
    const radius = .81 + i * .13;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, .022, 10, 112), material);
    const bead = new THREE.Mesh(new THREE.SphereGeometry(.078, 16, 12), material);
    bead.position.x = radius;
    ring.add(bead);
    rig.add(ring);
    return ring;
  });
  const dust = new THREE.BufferGeometry();
  const vertices = Float32Array.from({ length: 720 }, () => Math.random() * 2 - 1);
  dust.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  const points = new THREE.Points(dust, new THREE.PointsMaterial({
    color: 0x69abff, size: 2, sizeAttenuation: false, transparent: true, opacity: .4,
  }));
  scene.add(points);

  let width, height, distance, frame, last = 0, time = 0;
  const pointer = new THREE.Vector2();
  const offset = new THREE.Vector2();
  const { lerp, smoothstep } = THREE.MathUtils;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    distance = height / (2 * Math.tan(camera.fov * Math.PI / 360));
    renderer.setPixelRatio(Math.min(devicePixelRatio, width < 800 ? 1 : 1.5));
    renderer.setSize(width, height, false);
    points.scale.set(width, height, distance * .48);
    journey.classList.add('rendered'); journey.classList.toggle('active', journey.firstElementChild.offsetHeight <= height + 1);
  }
  function track(event) {
    if (event.pointerType === 'mouse') pointer.set(event.clientX / width - .5, .5 - event.clientY / height);
  }
  function animate(now) {
    frame = requestAnimationFrame(animate);
    if (now - last < (width < 800 ? 32 : 15)) return;
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    time += dt;
    offset.lerp(pointer, 1 - Math.exp(-5 * dt));

    const photo = portrait.getBoundingClientRect();
    const stage = journey.getBoundingClientRect();
    const target = orbit.getBoundingClientRect();
    const end = contact.getBoundingClientRect();
    const approach = smoothstep(height - stage.top, 0, height);
    const turn = smoothstep(-stage.top, -height * .45, stage.height - height * .68);
    const exit = smoothstep(height - stage.bottom, 0, height * .72);
    const finish = smoothstep(height - end.top, 0, height * .55);
    const travel = window.scrollY / height;
    const zoom = 1 - .19 * approach + .23 * exit - .14 * finish;
    camera.position.z = distance * zoom;
    points.rotation.z = travel * .15 + time * .009;
    points.material.opacity = .18 + .47 * (approach - exit);

    if (photo.bottom > 0) {
      portrait.style.setProperty('--axis', '0 1 0 ' + (offset.x * 16 - approach * 24) + 'deg');
      portrait.style.setProperty('--zoom', 1 + approach * .13);
    }
    if (stage.bottom > 0 && stage.top < height) {
      orbit.style.setProperty('--turn', (turn * 190 + offset.x * 12) + 'deg');
      Array.from(orbit.children).forEach((icon, i) => {
        const angle = (turn * 190 + i * 60) * Math.PI / 180;
        icon.style.setProperty('--depth', Math.sin(angle) * 98 + 'px');
      });
    }

    // Project screen anchors onto the camera's focal plane.
    const side = width - Math.min(width * .065, 100);
    const x = lerp(lerp(photo.right - 28, target.left + target.width / 2, approach), side, exit);
    const y = lerp(lerp(photo.top + 48, target.top + target.height / 2, approach), height * .47, exit);
    const radius = lerp(lerp(Math.min(74, photo.width * .19), target.width * .245, approach),
      Math.min(width * .034, 43) * (1 + finish * .35), exit);
    rig.position.set((x - width / 2) * zoom, (height / 2 - y) * zoom, 0);
    // On narrow screens keep the model clear of the biography and cards.
    const visibility = width < 1100
      ? (1 - smoothstep(approach, 0, .18) + smoothstep(approach, .86, 1)) * (1 - exit)
      : 1;
    rig.visible = visibility > .01;
    rig.scale.setScalar(radius * visibility);
    rig.rotation.set(.3 + offset.y + turn * 2, travel * .84 + offset.x, time * .12);
    core.rotation.y = time * .28 + travel;
    rings.forEach((ring, i) => {
      ring.rotation.set(i * .95 + travel * .7, time * .23 + i * 1.1, turn * 4 + i);
    });
    key.position.x = -3 + offset.x * 6;
    renderer.render(scene, camera);
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', track);
  frame = requestAnimationFrame(animate);
  return () => {
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', track);
    journey.classList.remove('active', 'rendered');
    cancelAnimationFrame(frame);
    scene.traverse(obj => obj.geometry?.dispose());
    [blue, gold, ice, points.material].forEach(material => material.dispose());
    renderer.dispose();
  };
}
