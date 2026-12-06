import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './VektorGallery.css';

const GALLERY_ITEMS = [
  {
    label: 'WEB STUDIO',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'MGMT SYS',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'TG BOTS',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'POSTERS',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'REPORTS',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'CUSTOM MVP',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'CLOUD API',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: '3D BRAND',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'AUTOMATION',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80&auto=format&fit=crop',
  },
  {
    label: 'UI SYSTEMS',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80&auto=format&fit=crop',
  },
];

const COUNT = GALLERY_ITEMS.length;
const COPIES = 3;
const TOTAL_MESHES = COUNT * COPIES;

const smoothstep = (e0, e1, x) => {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

const wrapOffset = (v, span) => {
  const half = span * 0.5;
  return ((((v + half) % span) + span) % span) - half;
};

const CARD_VERTEX = `
  uniform float uX;
  uniform vec2 uRes;
  uniform float uCardW;
  uniform float uS;
  uniform float uTopBase;
  uniform float uBotBase;
  uniform float uDistMult;
  varying vec2 vUv;

  float sstep(float e0, float e1, float x) {
    float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    vUv = uv;
    float W = uRes.x;
    float H = uRes.y;
    float pxX = W * 0.5 + uX * W + position.x * uCardW * uS;
    float dxn = (pxX - W * 0.5) / W;

    float topY = H * (uTopBase - 0.04 * sstep(0.28, 0.46, abs(dxn) * uDistMult));
    float botY = H * (uBotBase - 0.17 * sstep(0.11, 0.39, abs(uX) * uDistMult));
    float cy = (topY + botY) * 0.5;
    float smileY = mix(botY, topY, position.y + 0.5);
    smileY = cy + (smileY - cy) * uS;

    float fy = H - smileY;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pxX, fy, 0.0, 1.0);
  }
`;

const CARD_FRAGMENT = `
  uniform sampler2D uTex;
  uniform float uHasTex;
  uniform float uTexAspect;
  uniform vec2 uSize;
  uniform float uRev;
  uniform float uSeed;
  uniform float uHover;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  vec2 coverUv(vec2 uv, float boxAspect, float texAspect) {
    if (boxAspect <= 0.0 || texAspect <= 0.0) return uv;
    vec2 scale = vec2(1.0);
    if (boxAspect > texAspect) {
      scale.y = texAspect / boxAspect;
    } else {
      scale.x = boxAspect / texAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 p = (vUv - 0.5) * uSize;
    float r = 0.055 * min(uSize.x, uSize.y);
    vec2 q = abs(p) - (uSize * 0.5 - r);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    float alpha = 1.0 - smoothstep(-0.8, 0.8, d);
    if (alpha < 0.01) discard;

    float boxAspect = uSize.x / max(1.0, uSize.y);
    vec2 imgUv = coverUv(vUv, boxAspect, uTexAspect);
    vec3 texCol = uHasTex > 0.5 ? texture2D(uTex, imgUv).rgb : vec3(0.05);

    vec2 cell = floor(vUv * vec2(5.0, 7.0));
    float thresh = hash(cell + vec2(uSeed, uSeed * 1.7)) * 0.92 + 0.04;
    vec3 col = texCol;

    if (thresh > uRev) {
      if (thresh - uRev < 0.12 && uHasTex > 0.5) {
        vec2 centerUv = coverUv((cell + 0.5) / vec2(5.0, 7.0), boxAspect, uTexAspect);
        vec3 px = texture2D(uTex, centerUv).rgb * 0.8;
        col = mix(vec3(0.043, 0.043, 0.058), px, 0.85);
      } else {
        col = vec3(0.043, 0.043, 0.058);
      }
    }

    col *= 1.0 + uHover * 0.10;
    gl_FragColor = vec4(col, alpha);
  }
`;

const BG_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BG_FRAGMENT = `
  uniform vec3 uBase;
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    float dist = length(vUv - 0.5) * 1.414;
    vec3 col = uBase * (1.0 + 0.25 * (1.0 - clamp(dist, 0.0, 1.0)));
    float grain = (hash(vUv * 800.0 + fract(uTime)) - 0.5) * 0.012;
    gl_FragColor = vec4(col + grain, 1.0);
  }
`;

const POST_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const POST_FRAGMENT = `
  uniform sampler2D uScene;
  uniform vec2 uRes;
  uniform float uTime;
  varying vec2 vUv;

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  float edgeSdf(vec2 px, float W, float H) {
    float r = 0.20 * min(W, H);
    return -sdRoundBox(px - vec2(W, H) * 0.5, vec2(W, H) * 0.5, r);
  }

  void main() {
    float W = uRes.x;
    float H = uRes.y;
    vec2 px = vUv * uRes;

    float d = edgeSdf(px, W, H);
    float rim = 0.16 * min(W, H) * (1.0 + 0.25 * smoothstep(0.25, 0.0, vUv.y));
    float t = clamp(1.0 - d / rim, 0.0, 1.0);

    float eps = 2.0;
    vec2 n = normalize(vec2(
      edgeSdf(px + vec2(eps, 0.0), W, H) - edgeSdf(px - vec2(eps, 0.0), W, H),
      edgeSdf(px + vec2(0.0, eps), W, H) - edgeSdf(px - vec2(0.0, eps), W, H)
    ));
    vec2 tangent = vec2(-n.y, n.x);

    float bend = t * t * rim * 0.44;
    float spread = t * t * t * 0.0028 * min(W, H);

    vec3 col = vec3(0.0);
    for (int i = -2; i <= 2; i++) {
      vec2 baseSample = px - n * bend + tangent * (float(i) * spread);
      vec2 uvR = clamp((baseSample - n * bend * 0.06) / uRes, 0.001, 0.999);
      vec2 uvG = clamp(baseSample / uRes, 0.001, 0.999);
      vec2 uvB = clamp((baseSample + n * bend * 0.06) / uRes, 0.001, 0.999);
      col.r += texture2D(uScene, uvR).r;
      col.g += texture2D(uScene, uvG).g;
      col.b += texture2D(uScene, uvB).b;
    }
    col /= 5.0;

    float ang = atan((px.y - H * 0.5) / H, (px.x - W * 0.5) / W);
    float T = uTime;
    float lr = 0.5 + 0.5 * (0.62 * sin(2.0 * ang + 0.55 * T) + 0.38 * sin(3.0 * ang - 0.41 * T + 1.7));
    float lg = 0.5 + 0.5 * (0.62 * sin(2.0 * ang - 0.47 * T + 2.3) + 0.38 * sin(ang - 0.33 * T + 4.1));
    float lb = 0.5 + 0.5 * (0.62 * sin(ang + 0.38 * T + 4.6) + 0.38 * sin(3.0 * ang + 0.52 * T + 0.9));

    lr = smoothstep(0.32, 0.9, lr);
    lg = smoothstep(0.32, 0.9, lg);
    lb = smoothstep(0.32, 0.9, lb);
    lg *= (1.0 - 0.65 * lr);

    float xEdge = min(px.x, W - px.x);
    float bottom = px.y;
    float top = H - px.y;
    float k = clamp(min(xEdge / (0.11 * W), min(bottom / (0.18 * H), top / (0.12 * H))), 0.0, 1.0);
    float mask = pow(1.0 - k, 1.7);

    vec3 L = vec3(lr, lg, lb) + vec3(0.16, 0.15, 0.34);
    float lum = dot(L, vec3(0.299, 0.587, 0.114));
    vec3 light = mix(L, vec3(lum), 0.12);

    col += light * mask * 0.32;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function VektorGallery() {
  const hubRef = useRef(null);
  const canvasRef = useRef(null);
  const labelRefs = useRef([]);

  useEffect(() => {
    const hub = hubRef.current;
    const canvas = canvasRef.current;
    if (!hub || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);

    const orthoCam = new THREE.OrthographicCamera(0, 1, 1, 0, -100, 100);
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bgMat = new THREE.ShaderMaterial({
      uniforms: {
        uBase: { value: new THREE.Vector3(0.055, 0.055, 0.072) },
        uTime: { value: 0 },
      },
      vertexShader: BG_VERTEX,
      fragmentShader: BG_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

    const cardScene = new THREE.Scene();
    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');

    const cardTextures = GALLERY_ITEMS.map(({ image }) => {
      const ref = { ready: false, tex: null, aspect: 1.4 };
      texLoader.load(
        image,
        (tex) => {
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          if (tex.image?.width && tex.image?.height) {
            ref.aspect = tex.image.width / tex.image.height;
          }
          ref.tex = tex;
          ref.ready = true;
        },
        undefined,
        () => {
          ref.ready = false;
        }
      );
      return ref;
    });

    const cardGeo = new THREE.PlaneGeometry(1, 1, 48, 1);
    const meshes = [];
    for (let i = 0; i < TOTAL_MESHES; i++) {
      const itemIdx = i % COUNT;
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTex: { value: null },
          uHasTex: { value: 0 },
          uTexAspect: { value: 1.4 },
          uX: { value: 0 },
          uRes: { value: new THREE.Vector2(800, 340) },
          uCardW: { value: 160 },
          uS: { value: 1 },
          uSize: { value: new THREE.Vector2(160, 220) },
          uRev: { value: 0 },
          uSeed: { value: Math.random() * 100 },
          uHover: { value: 0 },
          uTopBase: { value: 0.16 },
          uBotBase: { value: 0.87 },
          uDistMult: { value: 1.0 },
        },
        vertexShader: CARD_VERTEX,
        fragmentShader: CARD_FRAGMENT,
        transparent: true,
        depthTest: false,
      });
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.frustumCulled = false;
      cardScene.add(mesh);
      meshes.push({
        index: i,
        itemIdx,
        xNorm: 0,
        mesh,
        mat,
        hover: 0,
        scale: 1,
        revStart: -1,
        wasVisible: false,
        introDone: false,
      });
    }

    const postScene = new THREE.Scene();
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const rt = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
    });

    const postMat = new THREE.ShaderMaterial({
      uniforms: {
        uScene: { value: rt.texture },
        uRes: { value: new THREE.Vector2(800, 340) },
        uTime: { value: 0 },
      },
      vertexShader: POST_VERTEX,
      fragmentShader: POST_FRAGMENT,
      depthTest: false,
      depthWrite: false,
    });
    postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

    let W = hub.clientWidth || 800;
    let H = hub.clientHeight || 340;

    const resize = () => {
      W = hub.clientWidth || 800;
      H = hub.clientHeight || 340;
      renderer.setPixelRatio(dpr);
      renderer.setSize(W, H, false);
      rt.setSize(Math.max(1, Math.round(W * dpr)), Math.max(1, Math.round(H * dpr)));
      orthoCam.right = W;
      orthoCam.top = H;
      orthoCam.updateProjectionMatrix();
      postMat.uniforms.uRes.value.set(W, H);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(hub);

    const st = {
      visible: true,
      target: 0,
      pos: 0,
      hoveredCard: -1,
      mouseX: -999,
      mouseY: -999,
      drag: null,
      startTime: performance.now(),
      lastTime: performance.now(),
      raf: 0,
    };

    const getMetrics = () => {
      const mobile = W < 760;
      const cardW = mobile ? 0.34 * W : 0.184 * W;
      const gap = mobile ? 0.014 * W : 0.008 * W;
      const pitchPx = cardW + gap;
      const pitchNorm = pitchPx / W;
      return {
        mobile,
        cardW,
        pitchNorm,
        spanNorm: TOTAL_MESHES * pitchNorm,
        topBase: mobile ? 0.18 : 0.16,
        botBase: mobile ? 0.87 : 0.88,
        distMult: mobile ? 1.4 : 1.0,
      };
    };

    const cardPt = (xNorm, u, v, scale, m) => {
      const pxX = W * 0.5 + xNorm * W + (u - 0.5) * m.cardW * scale;
      const dxn = (pxX - W * 0.5) / W;
      const topY = H * (m.topBase - 0.04 * smoothstep(0.28, 0.46, Math.abs(dxn) * m.distMult));
      const botY = H * (m.botBase - 0.17 * smoothstep(0.11, 0.39, Math.abs(xNorm) * m.distMult));
      const cy = (topY + botY) * 0.5;
      const smileY = botY + (topY - botY) * (v + 0.5);
      const y = cy + (smileY - cy) * scale;
      return { x: pxX, y, topY, botY };
    };

    const hitTestCard = (px, py) => {
      const m = getMetrics();
      for (let i = 0; i < meshes.length; i++) {
        const item = meshes[i];
        if (!item.mesh.visible) continue;
        const tl = cardPt(item.xNorm, 0, 0.5, item.scale, m);
        const tr = cardPt(item.xNorm, 1, 0.5, item.scale, m);
        const br = cardPt(item.xNorm, 1, -0.5, item.scale, m);
        if (
          px >= Math.min(tl.x, tr.x) &&
          px <= Math.max(tl.x, tr.x) &&
          py >= Math.min(tl.y, tr.y) &&
          py <= br.y
        ) {
          return i;
        }
      }
      return -1;
    };

    const onWheel = (e) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX > absY || e.shiftKey) {
        e.preventDefault();
        const delta = absX > absY ? e.deltaX : e.deltaY;
        const mult = W < 760 ? 2 : 1;
        st.target += delta * 0.00042 * mult;
      }
    };

    const onPointerDown = (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const rect = hub.getBoundingClientRect();
      st.mouseX = e.clientX - rect.left;
      st.mouseY = e.clientY - rect.top;
      st.drag = {
        id: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTarget: st.target,
        moved: false,
      };
    };

    const onPointerMove = (e) => {
      const rect = hub.getBoundingClientRect();
      st.mouseX = e.clientX - rect.left;
      st.mouseY = e.clientY - rect.top;

      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (!d.moved) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          st.drag = null;
          return;
        }
        d.moved = true;
      }
      st.target = d.startTarget - (dx / W) * 1.1;
    };

    const onPointerUp = (e) => {
      const d = st.drag;
      if (!d || e.pointerId !== d.id) return;
      const wasMoved = d.moved;
      st.drag = null;
      if (wasMoved) return;

      const rect = hub.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const clickedIdx = hitTestCard(px, py);
      if (clickedIdx >= 0) {
        // Focus the clicked card right in the center instead of opening a modal
        st.target = st.pos + meshes[clickedIdx].xNorm;
      }
    };

    const onKeyDown = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const m = getMetrics();
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      st.target = Math.round((st.target + dir * m.pitchNorm) / m.pitchNorm) * m.pitchNorm;
      e.preventDefault();
    };

    hub.addEventListener('wheel', onWheel, { passive: false });
    hub.addEventListener('pointerdown', onPointerDown);
    hub.addEventListener('pointermove', onPointerMove);
    hub.addEventListener('pointerup', onPointerUp);
    hub.addEventListener('pointercancel', onPointerUp);
    hub.addEventListener('keydown', onKeyDown);

    const visibility = new IntersectionObserver((entries) => {
      st.visible = entries.some((entry) => entry.isIntersecting);
      if (st.visible && !st.raf) {
        st.lastTime = performance.now();
        st.raf = requestAnimationFrame(loop);
      }
    });
    visibility.observe(hub);

    const loop = (now) => {
      st.raf = 0;
      if (!st.visible || document.hidden) return;
      st.raf = requestAnimationFrame(loop);

      const dt = Math.min(0.05, Math.max(0.001, (now - st.lastTime) / 1000));
      st.lastTime = now;
      const elapsedSec = (now - st.startTime) / 1000;

      const m = getMetrics();
      bgMat.uniforms.uTime.value = elapsedSec;
      postMat.uniforms.uTime.value = elapsedSec;

      const easeFactor = 1 - Math.pow(1 - 0.12, dt * 30);
      st.pos += (st.target - st.pos) * easeFactor;

      let nextHovered = -1;

      meshes.forEach((item, idx) => {
        const { mat, itemIdx } = item;
        const texInfo = cardTextures[itemIdx];
        if (texInfo.ready && mat.uniforms.uHasTex.value < 0.5) {
          mat.uniforms.uTex.value = texInfo.tex;
          mat.uniforms.uTexAspect.value = texInfo.aspect;
          mat.uniforms.uHasTex.value = 1;
        }

        const xNorm = wrapOffset(idx * m.pitchNorm - st.pos, m.spanNorm);
        item.xNorm = xNorm;
        const visibleInStrip = Math.abs(xNorm) < 0.68;
        item.mesh.visible = visibleInStrip;

        if (!item.introDone) {
          const introRev = Math.max(0, Math.min(1, (elapsedSec - 0.15 - Math.abs(xNorm) * 0.8) / 0.85));
          mat.uniforms.uRev.value = introRev;
          if (introRev >= 1) item.introDone = true;
        } else {
          if (visibleInStrip && !item.wasVisible) {
            item.revStart = now + Math.random() * 120;
          }
          if (item.revStart > 0) {
            const rev = Math.max(0, Math.min(1, (now - item.revStart) / 750));
            mat.uniforms.uRev.value = rev;
            if (rev >= 1) item.revStart = -1;
          } else {
            mat.uniforms.uRev.value = 1;
          }
        }
        item.wasVisible = visibleInStrip;

        const isCenter = Math.abs(xNorm) < m.pitchNorm * 0.48;
        const tl = cardPt(xNorm, 0, 0.5, item.scale, m);
        const tr = cardPt(xNorm, 1, 0.5, item.scale, m);
        const br = cardPt(xNorm, 1, -0.5, item.scale, m);

        if (
          item.mesh.visible &&
          st.mouseX >= Math.min(tl.x, tr.x) &&
          st.mouseX <= Math.max(tl.x, tr.x) &&
          st.mouseY >= Math.min(tl.y, tr.y) &&
          st.mouseY <= br.y
        ) {
          nextHovered = idx;
        }

        const focusTarget = nextHovered === idx || isCenter ? 1 : 0;
        item.hover += (focusTarget - item.hover) * 0.16;
        item.scale = 1 + (nextHovered === idx ? 0.025 : isCenter ? 0.015 : 0);

        const smileH = Math.max(10, tl.botY - tl.topY);
        const curW = m.cardW * item.scale;
        const curH = smileH * item.scale;

        mat.uniforms.uX.value = xNorm;
        mat.uniforms.uRes.value.set(W, H);
        mat.uniforms.uCardW.value = m.cardW;
        mat.uniforms.uS.value = item.scale;
        mat.uniforms.uSize.value.set(curW, curH);
        mat.uniforms.uHover.value = item.hover;
        mat.uniforms.uTopBase.value = m.topBase;
        mat.uniforms.uBotBase.value = m.botBase;
        mat.uniforms.uDistMult.value = m.distMult;

        const labelEl = labelRefs.current[idx];
        if (labelEl) {
          if (item.mesh.visible) {
            const angleDeg = (Math.atan2(tr.y - tl.y, tr.x - tl.x) * 180) / Math.PI;
            labelEl.style.opacity = isCenter ? '0.96' : '0.58';
            labelEl.style.transform = `translate3d(${tl.x + 2}px, ${tl.y - H * 0.012}px, 0) translateY(-100%) rotate(${angleDeg}deg)`;
            labelEl.style.display = 'block';
          } else {
            labelEl.style.display = 'none';
          }
        }
      });

      st.hoveredCard = nextHovered;
      hub.style.cursor = nextHovered >= 0 ? 'pointer' : 'grab';

      renderer.setRenderTarget(rt);
      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.render(cardScene, orthoCam);

      renderer.setRenderTarget(null);
      renderer.render(postScene, postCam);
    };

    const startWhenReady = () => {
      if (!st.raf) {
        st.lastTime = performance.now();
        st.raf = requestAnimationFrame(loop);
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(startWhenReady);
    } else {
      startWhenReady();
    }

    return () => {
      cancelAnimationFrame(st.raf);
      visibility.disconnect();
      ro.disconnect();
      hub.removeEventListener('wheel', onWheel);
      hub.removeEventListener('pointerdown', onPointerDown);
      hub.removeEventListener('pointermove', onPointerMove);
      hub.removeEventListener('pointerup', onPointerUp);
      hub.removeEventListener('pointercancel', onPointerUp);
      hub.removeEventListener('keydown', onKeyDown);
      rt.dispose();
      cardGeo.dispose();
      bgMat.dispose();
      postMat.dispose();
      meshes.forEach((m) => m.mat.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={hubRef}
      className="vektor-hub"
      tabIndex={0}
      role="region"
      aria-label="Spacestack interactive services gallery"
    >
      <canvas ref={canvasRef} className="vektor-canvas" />
      <div className="vektor-labels" aria-hidden="true">
        {Array.from({ length: TOTAL_MESHES }, (_, i) => (
          <span
            key={i}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="vektor-card-label"
          >
            {GALLERY_ITEMS[i % COUNT].label}
          </span>
        ))}
      </div>
    </div>
  );
}
