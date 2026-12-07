import * as THREE from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

// Particle field that morphs between 5 shapes:
// 0 sphere · 1 torus knot · 2 galaxy · 3 cube · 4 play button
export function createScene(canvas, { reducedMotion = false } = {}) {
  const isMobile = matchMedia('(max-width: 768px)').matches;
  const COUNT = isMobile || reducedMotion ? 9000 : 20000;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 10);

  // ---------- shapes ----------
  const sampleMesh = (geo, scale = 1) => {
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial());
    const sampler = new MeshSurfaceSampler(mesh).build();
    const out = new Float32Array(COUNT * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < COUNT; i++) {
      sampler.sample(v);
      v.multiplyScalar(scale);
      v.toArray(out, i * 3);
    }
    geo.dispose();
    return out;
  };

  const sphere = () => {
    const out = new Float32Array(COUNT * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const R = 2.6 + (Math.random() - 0.5) * 0.12;
      out.set([Math.cos(t) * r * R, y * R, Math.sin(t) * r * R], i * 3);
    }
    return out;
  };

  const galaxy = () => {
    const out = new Float32Array(COUNT * 3);
    const arms = 4;
    for (let i = 0; i < COUNT; i++) {
      const radius = Math.pow(Math.random(), 1.6) * 4.6;
      const branch = ((i % arms) / arms) * Math.PI * 2;
      const spin = radius * 1.15;
      const rnd = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.5 * (1 + radius * 0.25);
      const a = branch + spin;
      // tilted disc
      const x = Math.cos(a) * radius + rnd();
      const z = Math.sin(a) * radius + rnd();
      const y = rnd() * 0.5;
      out.set([x, y * 0.9 + z * 0.35, z * 0.9 - y * 0.35], i * 3);
    }
    return out;
  };

  const playButton = () => {
    const s = new THREE.Shape();
    s.moveTo(-1.4, -1.65);
    s.lineTo(1.9, 0);
    s.lineTo(-1.4, 1.65);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.15, bevelSegments: 3 });
    geo.translate(-0.2, 0, -0.35);
    return sampleMesh(geo);
  };

  const shapes = [
    sphere(),
    sampleMesh(new THREE.TorusKnotGeometry(1.75, 0.5, 220, 32)),
    galaxy(),
    sampleMesh(new THREE.BoxGeometry(3.4, 3.4, 3.4, 4, 4, 4)),
    playButton(),
  ];

  const rand = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) rand[i] = Math.random();

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
  for (let k = 1; k < shapes.length; k++) geometry.setAttribute(`aPos${k}`, new THREE.BufferAttribute(shapes[k], 3));
  geometry.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

  const uniforms = {
    uTime: { value: 0 },
    uMorph: { value: 0 },
    uMouse: { value: new THREE.Vector3(99, 99, 0) },
    uMouseStrength: { value: reducedMotion ? 0 : 1 },
    uPixelRatio: { value: renderer.getPixelRatio() },
    uSize: { value: isMobile ? 34 : 30 },
    uColorA: { value: new THREE.Color('#c6ff3d') },
    uColorB: { value: new THREE.Color('#7c5cff') },
    uColorC: { value: new THREE.Color('#3de0ff') },
    uRainbow: { value: 0 },
    uTimeF: { value: 0 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uMorph;
      uniform vec3 uMouse;
      uniform float uMouseStrength;
      uniform float uPixelRatio;
      uniform float uSize;
      attribute vec3 aPos1;
      attribute vec3 aPos2;
      attribute vec3 aPos3;
      attribute vec3 aPos4;
      attribute float aRand;
      varying float vRand;
      varying float vForce;
      varying float vMid;

      void main() {
        // per-particle stagger so the morph ripples instead of snapping
        float m = clamp(uMorph, 0.0, 4.0);
        float seg = floor(min(m, 3.999));
        float f = clamp((m - seg) * 1.35 - aRand * 0.35, 0.0, 1.0);
        f = smoothstep(0.0, 1.0, f);
        vec3 a; vec3 b;
        if (seg < 0.5)      { a = position; b = aPos1; }
        else if (seg < 1.5) { a = aPos1;    b = aPos2; }
        else if (seg < 2.5) { a = aPos2;    b = aPos3; }
        else                { a = aPos3;    b = aPos4; }
        vec3 p = mix(a, b, f);

        // explode outward mid-transition
        float mid = sin(f * 3.14159);
        p += normalize(p + 0.0001) * mid * (0.4 + aRand * 1.4);
        p.y += mid * sin(aRand * 40.0 + uTime) * 0.3;

        // idle breathing
        p.x += sin(uTime * 0.7 + aRand * 30.0 + p.y * 1.3) * 0.035;
        p.y += cos(uTime * 0.6 + aRand * 20.0 + p.x * 1.3) * 0.035;
        p.z += sin(uTime * 0.5 + aRand * 10.0) * 0.035;

        vec4 world = modelMatrix * vec4(p, 1.0);

        // mouse repel (in world xy, mouse projected on z=0 plane)
        vec2 d = world.xy - uMouse.xy;
        float dist = length(d);
        float force = smoothstep(1.8, 0.0, dist) * uMouseStrength;
        world.xy += normalize(d + 0.0001) * force * 0.85;
        world.z += force * 0.8;

        vec4 mv = viewMatrix * world;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPixelRatio * (0.35 + aRand * 0.9) * (1.0 + force * 1.2) / -mv.z;

        vRand = aRand;
        vForce = force;
        vMid = mid;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      uniform float uRainbow;
      uniform float uTimeF;
      varying float vRand;
      varying float vForce;
      varying float vMid;

      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float alpha = pow(1.0 - d * 2.0, 1.8);
        vec3 col = mix(uColorB, uColorA, smoothstep(0.35, 1.0, vRand));
        col = mix(col, uColorC, max(vForce, vMid * 0.6));
        vec3 rb = 0.55 + 0.45 * cos(6.2831 * (vRand + uTimeF * 0.15 + vec3(0.0, 0.33, 0.67)));
        col = mix(col, rb, uRainbow);
        gl_FragColor = vec4(col, alpha * (0.55 + vRand * 0.45));
      }
    `,
  });

  const points = new THREE.Points(geometry, material);
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  // ---------- background dust ----------
  const DUST = isMobile ? 600 : 1500;
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) {
    dustPos.set([(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 30, -Math.random() * 20 - 2], i * 3);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ size: 0.05, color: '#8f8fa8', transparent: true, opacity: 0.5, depthWrite: false })
  );
  scene.add(dust);

  // ---------- interaction ----------
  const state = { morph: 0, offsetX: 0, scroll: 0, rainbow: 0 };
  const mouseNdc = new THREE.Vector2(10, 10);
  const pointer = { x: 0, y: 0 };
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();

  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    mouseNdc.set(pointer.x, pointer.y);
  });
  document.addEventListener('pointerleave', () => mouseNdc.set(10, 10));

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    uniforms.uPixelRatio.value = renderer.getPixelRatio();
  };
  window.addEventListener('resize', onResize);

  const smoothMouse = new THREE.Vector3(99, 99, 0);

  renderer.setAnimationLoop((now) => {
    if (state.paused) return;
    const t = now / 1000;
    uniforms.uTime.value = t;
    uniforms.uTimeF.value = t;
    uniforms.uRainbow.value += (state.rainbow - uniforms.uRainbow.value) * 0.05;
    uniforms.uMorph.value = state.morph;

    raycaster.setFromCamera(mouseNdc, camera);
    if (raycaster.ray.intersectPlane(plane, hit)) smoothMouse.lerp(hit, 0.12);
    uniforms.uMouse.value.copy(smoothMouse);

    const spin = reducedMotion ? 0.02 : 0.08;
    group.rotation.y = t * spin + pointer.x * 0.35;
    group.rotation.x = Math.sin(t * 0.2) * 0.1 - pointer.y * 0.25;
    group.position.x += (state.offsetX - group.position.x) * 0.05;

    dust.rotation.y = t * 0.01;
    dust.position.y = state.scroll * 4;
    camera.position.x += (pointer.x * 0.4 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  });

  return { state, setRainbow: (on) => (state.rainbow = on ? 1 : 0) };
}
