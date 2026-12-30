import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const skyVert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const skyFrag = /* glsl */ `
precision highp float;
uniform float uTime, uScroll, uNight, uAspect;
uniform vec2 uMouse;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
vec3 ramp(float s, vec3 a, vec3 b, vec3 c, vec3 d) {
  if (s < 0.4) return mix(a, b, smoothstep(0.0, 0.4, s));
  if (s < 0.75) return mix(b, c, smoothstep(0.4, 0.75, s));
  return mix(c, d, smoothstep(0.75, 1.0, s));
}

void main() {
  vec2 uv = vUv;
  float s = uScroll;

  vec3 top = ramp(s, vec3(.44,.68,.92), vec3(.32,.60,.90), vec3(.35,.33,.76), vec3(.16,.15,.46));
  vec3 mid = ramp(s, vec3(.93,.80,.90), vec3(.68,.84,.96), vec3(.94,.54,.68), vec3(.62,.36,.60));
  vec3 bot = ramp(s, vec3(.98,.83,.75), vec3(.96,.88,.92), vec3(.98,.66,.40), vec3(.96,.50,.40));

  vec3 nTop = mix(vec3(.04,.05,.18), vec3(.01,.01,.08), s);
  vec3 nMid = mix(vec3(.14,.12,.36), vec3(.08,.06,.25), s);
  vec3 nBot = mix(vec3(.34,.21,.42), vec3(.22,.10,.30), s);

  top = mix(top, nTop, uNight);
  mid = mix(mid, nMid, uNight);
  bot = mix(bot, nBot, uNight);

  vec3 col = uv.y > 0.5
    ? mix(mid, top, smoothstep(0.5, 1.0, uv.y))
    : mix(bot, mid, smoothstep(0.0, 0.5, uv.y));

  vec2 p = vec2((uv.x - 0.5) * uAspect, uv.y);
  vec2 sunPos = vec2(0.3 * uAspect, mix(0.86, 0.16, s));
  vec2 moonPos = vec2(0.3 * uAspect, 0.82);
  vec2 lp = mix(sunPos, moonPos, uNight);
  float d = length(p - lp);

  vec3 sunCol = mix(vec3(.98, .92, .76), vec3(1.0, .55, .30), smoothstep(0.35, 1.0, s));
  vec3 lc = mix(sunCol, vec3(.96, .93, .82), uNight);
  float disk = 1.0 - smoothstep(0.055, 0.068, d);
  float moonShade = uNight * (1.0 - smoothstep(0.06, 0.075, length(p - lp - vec2(0.03, 0.02)))) * 0.85;
  col = mix(col, lc, disk * (1.0 - moonShade) * mix(0.78, 1.0, uNight));
  col += lc * exp(-d * 5.2) * mix(0.24, 0.18, uNight);

  float ang = atan(p.y - lp.y, p.x - lp.x);
  float rays = pow(noise(vec2(ang * 7.0, uTime * 0.06)), 3.0) * exp(-d * 2.2);
  col += lc * rays * 0.07 * (1.0 - uNight);

  vec2 cp = vec2(p.x * 1.4 + uTime * 0.012, p.y * 3.2) + uMouse * 0.04;
  float c1 = fbm(cp);
  float c2 = fbm(cp * 1.8 + vec2(uTime * 0.02, 3.0));
  float bank = smoothstep(0.52, 0.8, c1) * smoothstep(0.0, 0.3, uv.y) * (1.0 - smoothstep(0.7, 0.95, uv.y));
  float bank2 = smoothstep(0.6, 0.85, c2) * (1.0 - smoothstep(0.0, 0.45, uv.y));
  vec3 cloudLit = mix(vec3(1.0), vec3(1.0, .72, .62), smoothstep(0.45, 1.0, s));
  vec3 cloudCol = mix(cloudLit, vec3(.32, .28, .52), uNight);
  float rim = exp(-length(p - lp) * 2.0) * (1.0 - uNight);
  col = mix(col, cloudCol + rim * lc * 0.4, bank * 0.32);
  col = mix(col, cloudCol * 0.95, bank2 * 0.22);

  float ax = p.x * 1.1 + uTime * 0.025;
  float wave = 0.72 + 0.07 * sin(ax * 2.2 + fbm(vec2(ax, uTime * 0.08)) * 3.0);
  float aur = (1.0 - smoothstep(0.0, 0.14, abs(uv.y - wave))) * fbm(vec2(ax * 3.0, uv.y * 7.0 - uTime * 0.15));
  col += uNight * aur * mix(vec3(.25, .95, .7), vec3(.75, .45, 1.0), uv.x) * 0.32;

  float vig = 1.0 - smoothstep(0.4, 1.3, length((uv - 0.5) * vec2(uAspect * 0.75, 1.0)));
  col *= mix(0.72, 1.0, vig);
  gl_FragColor = vec4(col, 1.0);
}
`;

const starVert = /* glsl */ `
attribute float aSeed;
uniform float uTime, uSize, uScale;
varying float vTw;
void main() {
  vTw = 0.55 + 0.45 * sin(uTime * (1.0 + aSeed * 3.0) + aSeed * 40.0);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize * (1.0 + aSeed * 1.6) * (uScale / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

const starFrag = /* glsl */ `
uniform float uOpacity;
uniform vec3 uColor;
varying float vTw;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(uColor, a * vTw * uOpacity);
}
`;

function petalGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(0.48, -0.25, 0.42, 0.36, 0.09, 0.5);
  s.lineTo(0, 0.37);
  s.lineTo(-0.09, 0.5);
  s.bezierCurveTo(-0.42, 0.36, -0.48, -0.25, 0, -0.5);
  const g = new THREE.ShapeGeometry(s, 8);
  g.scale(0.26, 0.26, 0.26);
  return g;
}

interface Sky3DProps {
  night: boolean;
}

export function Sky3D({ night }: Sky3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nightTargetRef = useRef(night ? 1 : 0);

  useEffect(() => {
    nightTargetRef.current = night ? 1 : 0;
  }, [night]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.autoClear = false;
    el.appendChild(renderer.domElement);

    // Background fullscreen shader pass
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const skyU = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uNight: { value: nightTargetRef.current },
      uAspect: { value: 1 },
      uMouse: { value: new THREE.Vector2() },
    };
    const skyMat = new THREE.ShaderMaterial({
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      uniforms: skyU,
      depthWrite: false,
    });
    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMat);
    bgScene.add(bgMesh);

    // 3D foreground layer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 200);
    camera.position.set(0, 0, 10);
    const halfH = (z: number) =>
      Math.tan(THREE.MathUtils.degToRad(30)) * (camera.position.z - z);

    // Stars
    const STARS = small ? 220 : 420;
    const sp = new Float32Array(STARS * 3);
    const ss = new Float32Array(STARS);
    for (let i = 0; i < STARS; i++) {
      sp[i * 3] = (Math.random() - 0.5) * 120;
      sp[i * 3 + 1] = (Math.random() - 0.2) * 60;
      sp[i * 3 + 2] = -40 - Math.random() * 20;
      ss[i] = Math.random();
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    starGeo.setAttribute('aSeed', new THREE.BufferAttribute(ss, 1));
    const starU = {
      uTime: skyU.uTime,
      uSize: { value: 1.8 },
      uScale: { value: 90 },
      uOpacity: { value: nightTargetRef.current },
      uColor: { value: new THREE.Color('#fffbe8') },
    };
    const starMat = new THREE.ShaderMaterial({
      vertexShader: starVert,
      fragmentShader: starFrag,
      uniforms: starU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Fireflies at night
    const FF = small ? 12 : 24;
    const fp = new Float32Array(FF * 3);
    const fs = new Float32Array(FF);
    const ffBase: { x: number; y: number; z: number; ph: number }[] = [];
    for (let i = 0; i < FF; i++) {
      const z = -2 - Math.random() * 6;
      ffBase.push({
        x: (Math.random() - 0.5) * 2,
        y: (Math.random() - 0.5) * 2,
        z,
        ph: Math.random() * 10,
      });
      fs[i] = 0.6 + Math.random() * 0.4;
    }
    const ffGeo = new THREE.BufferGeometry();
    ffGeo.setAttribute('position', new THREE.BufferAttribute(fp, 3));
    ffGeo.setAttribute('aSeed', new THREE.BufferAttribute(fs, 1));
    const ffU = {
      uTime: skyU.uTime,
      uSize: { value: 3.4 },
      uScale: { value: 60 },
      uOpacity: { value: nightTargetRef.current },
      uColor: { value: new THREE.Color('#fff2a0') },
    };
    const ffMat = new THREE.ShaderMaterial({
      vertexShader: starVert,
      fragmentShader: starFrag,
      uniforms: ffU,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(ffGeo, ffMat));

    // Sakura Petals
    const N = small ? 16 : 34;
    const petalGeo = petalGeometry();
    const petalMat = new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const petals = new THREE.InstancedMesh(petalGeo, petalMat, N);
    const palette = ['#ffc4d6', '#ffb0c8', '#ffe3ec', '#ffd1dc', '#f7a8c4'].map(
      (c) => new THREE.Color(c)
    );
    const P = Array.from({ length: N }, (_, i) => {
      const z = -4 + Math.random() * 7;
      const h = halfH(z);
      petals.setColorAt(i, palette[i % palette.length]);
      return {
        x: (Math.random() - 0.5) * h * 4,
        y: (Math.random() - 0.5) * h * 2,
        z,
        vx: 0.35 + Math.random() * 0.45,
        vy: -0.25 - Math.random() * 0.32,
        kx: 0,
        ky: 0,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        rz: Math.random() * 6,
        sr: 0.4 + Math.random() * 1.1,
        s: 0.6 + Math.random() * 0.7,
        ph: Math.random() * 10,
      };
    });
    scene.add(petals);
    const dummy = new THREE.Object3D();

    const mouse = new THREE.Vector2(0, 0);
    let scrollNorm = 0;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      skyU.uAspect.value = w / h;
      starU.uScale.value = h * 0.14;
      ffU.uScale.value = h * 0.1;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    resize();
    onScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      skyU.uTime.value = t;
      skyU.uScroll.value += (scrollNorm - skyU.uScroll.value) * 0.06;
      skyU.uNight.value += (nightTargetRef.current - skyU.uNight.value) * 0.05;
      skyU.uMouse.value.lerp(mouse, 0.05);

      const nVal = skyU.uNight.value;
      starU.uOpacity.value = nVal * 0.95;
      ffU.uOpacity.value = nVal * 0.85;
      petalMat.opacity = 0.9 - nVal * 0.45;

      // Update fireflies
      const fPos = ffGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < FF; i++) {
        const b = ffBase[i];
        const h = halfH(b.z);
        fPos.setXYZ(
          i,
          b.x * h * camera.aspect + Math.sin(t * 0.6 + b.ph) * 0.8,
          b.y * h + Math.cos(t * 0.5 + b.ph) * 0.6,
          b.z
        );
      }
      fPos.needsUpdate = true;

      if (!reduce) {
        for (let i = 0; i < N; i++) {
          const p = P[i];
          const h = halfH(p.z);
          const w = h * camera.aspect;
          p.x += p.vx * dt + Math.sin(t + p.ph) * 0.06 * dt;
          p.y += p.vy * dt;
          p.rx += p.sr * dt;
          p.ry += p.sr * 0.8 * dt;
          p.rz += p.sr * 0.6 * dt;

          const mx = mouse.x * w;
          const my = mouse.y * h;
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 2.4 && dist > 0.01) {
            p.kx += (dx / dist) * dt * 2.5;
            p.ky += (dy / dist) * dt * 2.5;
          }
          p.x += p.kx * dt;
          p.y += p.ky * dt;
          p.kx *= 0.92;
          p.ky *= 0.92;

          if (p.y < -h - 1) {
            p.y = h + 1;
            p.x = (Math.random() - 0.5) * w * 2;
          }
          if (p.x > w + 1) p.x = -w - 1;

          dummy.position.set(p.x, p.y, p.z);
          dummy.rotation.set(p.rx, p.ry, p.rz);
          dummy.scale.setScalar(p.s);
          dummy.updateMatrix();
          petals.setMatrixAt(i, dummy.matrix);
        }
        petals.instanceMatrix.needsUpdate = true;
      }

      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      bgMesh.geometry.dispose();
      skyMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      ffGeo.dispose();
      ffMat.dispose();
      petalGeo.dispose();
      petalMat.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="sky-wrap" aria-hidden="true">
      <div className="sky-day" />
      <div className="sky-night" />
      <div ref={containerRef} className="sky3d" />
      <div className="kiki-fly">
        <svg viewBox="0 0 160 80" width="130" height="65" aria-hidden="true">
          <path d="M34 52 L150 40" stroke="#5b3d26" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M36 51 L6 40 L3 52 L8 64 Z" fill="#caa36a" />
          <path d="M12 46 L34 51 M10 56 L34 52" stroke="#a9834e" strokeWidth="1" />
          <path d="M80 47 L104 44 L102 24 Q92 16 84 24 Z" fill="#2b2f5c" />
          <path d="M86 46 L80 62 M96 45 L94 62" stroke="#2b2f5c" strokeWidth="3" strokeLinecap="round" />
          <path d="M100 30 L116 38" stroke="#2b2f5c" strokeWidth="3" strokeLinecap="round" />
          <circle cx="93" cy="16" r="7.5" fill="#3a2a22" />
          <path d="M89 9 L82 3 L84 13 Z M97 9 L104 3 L102 13 Z" fill="#e2445c" />
          <circle cx="93" cy="9" r="2" fill="#e2445c" />
          <ellipse cx="62" cy="45" rx="6" ry="4" fill="#16121c" />
          <circle cx="58" cy="39" r="4" fill="#16121c" />
          <path d="M55 37 L55 32 L58 36 Z M59 36 L62 32 L62 37 Z" fill="#16121c" />
          <path d="M67 45 Q74 42 72 36" stroke="#16121c" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
