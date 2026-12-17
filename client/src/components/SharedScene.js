import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as THREE from 'three';

const BG_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const BG_FRAGMENT = `
  uniform float uTime;
  uniform float uScroll;
  uniform float uInnerMode;
  uniform vec2 uPointer;
  varying vec2 vUv;

  vec3 renderPastelHero(vec2 uv) {
    vec3 skyTop = vec3(0.74, 0.72, 0.96);
    vec3 skyMid = vec3(0.89, 0.80, 0.96);
    vec3 skyLow = vec3(0.98, 0.81, 0.89);

    vec3 sky = mix(skyLow, skyMid, smoothstep(0.36, 0.68, uv.y));
    sky = mix(sky, skyTop, smoothstep(0.66, 1.0, uv.y));

    float ridgeBack = 0.42 + 0.045 * sin(uv.x * 3.1 + 0.6 + uPointer.x * 0.12)
                           + 0.018 * cos(uv.x * 7.0);
    float ridgeFront = 0.36 + 0.036 * sin(uv.x * 4.4 + 2.2 + uPointer.x * 0.18);

    float inBackDune = 1.0 - smoothstep(ridgeBack - 0.015, ridgeBack + 0.015, uv.y);
    float inFrontDune = 1.0 - smoothstep(ridgeFront - 0.012, ridgeFront + 0.012, uv.y);

    vec3 backDuneCol = mix(vec3(0.84, 0.71, 0.94), vec3(0.94, 0.74, 0.88), uv.x * 0.8);
    vec3 frontDuneCol = mix(vec3(0.68, 0.59, 0.89), vec3(0.86, 0.64, 0.84), uv.x);

    vec3 col = mix(sky, backDuneCol, inBackDune * step(0.34, uv.y));
    col = mix(col, frontDuneCol, inFrontDune * step(0.30, uv.y));

    float waterMask = 1.0 - smoothstep(0.31, 0.34, uv.y);
    float ripple = sin(uv.y * 95.0 - uTime * 1.4 + sin(uv.x * 14.0) * 1.6) * 0.5 + 0.5;
    vec3 waterBase = mix(vec3(0.18, 0.23, 0.44), vec3(0.68, 0.72, 0.94), smoothstep(0.0, 0.34, uv.y));
    float specBand = exp(-pow((uv.x - (0.62 + uPointer.x * 0.08)) * 3.2, 2.0)) * ripple * 0.24;
    vec3 water = waterBase + vec3(0.98, 0.88, 0.96) * specBand;
    col = mix(col, water, waterMask);

    float haze = exp(-pow((uv.y - 0.36) * 7.5, 2.0));
    col = mix(col, vec3(0.96, 0.91, 0.98), haze * 0.38);

    return col;
  }

  vec3 renderDeepServices(vec2 uv) {
    vec3 topCol = vec3(0.039, 0.086, 0.157);
    vec3 botCol = vec3(0.012, 0.022, 0.048);
    vec3 col = mix(botCol, topCol, uv.y);

    vec2 pBlue = vec2(0.26 + sin(uTime * 0.2) * 0.04 + uPointer.x * 0.05, 0.62);
    vec2 pCyan = vec2(0.76 - cos(uTime * 0.18) * 0.04 - uPointer.x * 0.04, 0.34);

    float dBlue = length((uv - pBlue) * vec2(1.0, 1.3));
    float dCyan = length((uv - pCyan) * vec2(1.0, 1.3));

    col += vec3(0.11, 0.35, 0.88) * exp(-dBlue * dBlue * 4.5) * 0.42;
    col += vec3(0.05, 0.68, 0.88) * exp(-dCyan * dCyan * 5.2) * 0.32;
    return col;
  }

  vec3 renderVolumetricDark(vec2 uv) {
    vec3 col = mix(vec3(0.015, 0.024, 0.055), vec3(0.035, 0.068, 0.14), uv.y);

    float rayCoord = uv.x * 1.2 + uv.y * 0.65;
    float rayA = pow(max(0.0, sin(rayCoord * 7.5 + uTime * 0.22)), 6.0);
    float rayB = pow(max(0.0, cos(rayCoord * 4.2 - uTime * 0.15)), 5.0);
    float rayMask = smoothstep(0.1, 0.95, uv.y);

    col += vec3(0.15, 0.44, 0.95) * rayA * rayMask * 0.20;
    col += vec3(0.14, 0.78, 0.94) * rayB * rayMask * 0.14;
    return col;
  }

  vec3 renderUnderwaterCta(vec2 uv) {
    vec3 deepAbyss = vec3(0.014, 0.078, 0.135);
    vec3 midTeal = vec3(0.042, 0.255, 0.365);
    vec3 surfaceAzure = vec3(0.095, 0.44, 0.60);

    vec3 col = mix(deepAbyss, midTeal, smoothstep(0.05, 0.68, uv.y));
    col = mix(col, surfaceAzure, smoothstep(0.65, 1.0, uv.y));

    float shaftAngle = uv.x * 1.45 - (1.0 - uv.y) * 0.42;
    float shafts = pow(max(0.0, sin(shaftAngle * 11.0 + uTime * 0.35)), 4.0) * 0.65
                 + pow(max(0.0, sin(shaftAngle * 6.0 - uTime * 0.2)), 5.0) * 0.5;
    float topAtten = smoothstep(0.12, 0.95, uv.y);
    col += vec3(0.32, 0.85, 0.96) * shafts * topAtten * 0.28;

    float coralHeightA = 0.08 + 0.055 * max(0.0, sin(uv.x * 18.0 + uTime * 0.3))
                              + 0.03 * cos(uv.x * 31.0);
    float coralHeightB = 0.05 + 0.045 * max(0.0, sin(uv.x * 26.0 + 1.4));

    float inCoralBack = 1.0 - smoothstep(coralHeightA - 0.012, coralHeightA + 0.012, uv.y);
    float inCoralFront = 1.0 - smoothstep(coralHeightB - 0.01, coralHeightB + 0.01, uv.y);

    vec3 coralSoft = mix(vec3(0.55, 0.20, 0.42), vec3(0.95, 0.48, 0.69), 0.55);
    vec3 coralDark = mix(vec3(0.28, 0.10, 0.26), vec3(0.76, 0.32, 0.55), 0.45);

    col = mix(col, coralSoft * 0.65, inCoralBack * 0.85);
    col = mix(col, coralDark * 0.72, inCoralFront * 0.92);

    return col;
  }

  void main() {
    if (uInnerMode > 0.5) {
      vec3 innerCol = mix(renderDeepServices(vUv), renderVolumetricDark(vUv), 0.42);
      gl_FragColor = vec4(innerCol, 1.0);
      return;
    }

    vec3 z1 = renderPastelHero(vUv);
    vec3 z2 = renderDeepServices(vUv);
    vec3 z3 = renderVolumetricDark(vUv);
    vec3 z4 = renderUnderwaterCta(vUv);

    float w12 = smoothstep(0.03, 0.14, uScroll);
    float w23 = smoothstep(0.40, 0.58, uScroll);
    float w34 = smoothstep(0.74, 0.90, uScroll);

    vec3 col = mix(z1, z2, w12);
    col = mix(col, z3, w23);
    col = mix(col, z4, w34);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const DUST_VERTEX = `
  uniform float uTime;
  uniform float uScroll;
  attribute float aPhase;
  attribute float aSize;
  varying float vPhase;

  void main() {
    vec3 pos = position;
    pos.y = mod(pos.y + uTime * 0.14 + uScroll * 1.4 + 4.5, 9.0) - 4.5;
    pos.x += sin(uTime * 0.45 + aPhase) * 0.15;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (160.0 / -mvPos.z);
    vPhase = aPhase;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAGMENT = `
  uniform float uTime;
  varying float vPhase;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float radial = pow(1.0 - d * 2.0, 2.2);
    float shimmer = 0.55 + 0.45 * sin(uTime * 1.8 + vPhase * 5.0);
    vec3 col = mix(vec3(0.45, 0.85, 1.0), vec3(0.95, 0.96, 1.0), radial);
    gl_FragColor = vec4(col, radial * shimmer * 0.68);
  }
`;

const SharedScene = () => {
  const { pathname } = useLocation();
  const mode = pathname === '/' ? 'home' : 'inner';
  const [pastHero, setPastHero] = useState(false);
  const canvasHostRef = useRef(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    if (mode !== 'home') {
      setPastHero(false);
      return;
    }
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: window.innerWidth >= 768,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 6.2);

    // Lighting for glass spheres
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.9);
    dirLight1.position.set(5, 6, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 1.4);
    dirLight2.position.set(-5, 3, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xf472b6, 1.6);
    pointLight.position.set(2, -2, 3);
    scene.add(pointLight);

    // 1. Scroll-Reactive Shader Backdrop Plane
    const bgUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uInnerMode: { value: modeRef.current === 'inner' ? 1 : 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: BG_VERTEX,
      fragmentShader: BG_FRAGMENT,
      uniforms: bgUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgMesh.renderOrder = -20;
    bgMesh.frustumCulled = false;
    scene.add(bgMesh);

    // 2. Floating Glass / Iridescent Spheres
    const sphereGroup = new THREE.Group();
    scene.add(sphereGroup);

    const sphereCount = isMobile ? 6 : 11;
    const spheresData = [];
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.34,
      roughness: 0.05,
      metalness: 0.05,
      clearcoat: 1,
      iridescence: 0.65,
      reflectivity: 0.9,
    });

    const sphereMeshes = [];
    for (let i = 0; i < sphereCount; i++) {
      const rx = ((i * 67 + 19) % 100) / 100;
      const ry = ((i * 137 + 41) % 100) / 100;
      const rz = ((i * 211 + 73) % 100) / 100;
      const radius = 0.14 + ry * 0.24;
      const data = {
        baseX: (rx - 0.5) * 9.5,
        baseY: (ry - 0.5) * 6.5,
        baseZ: -1.8 + rz * 1.4,
        radius,
        speed: 0.18 + rz * 0.22,
        phase: rx * Math.PI * 2,
      };
      spheresData.push(data);
      const geo = new THREE.SphereGeometry(radius, 24, 24);
      const mesh = new THREE.Mesh(geo, sphereMat);
      mesh.position.set(data.baseX, data.baseY, data.baseZ);
      sphereGroup.add(mesh);
      sphereMeshes.push({ mesh, geo });
    }

    // 3. Shimmering Stardust Particles
    const dustCount = isMobile ? 24 : 56;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustPhases = new Float32Array(dustCount);
    const dustSizes = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      const a = ((i * 53 + 11) % 1000) / 1000;
      const b = ((i * 179 + 29) % 1000) / 1000;
      const c = ((i * 293 + 61) % 1000) / 1000;
      dustPositions[i * 3] = (a - 0.5) * 12;
      dustPositions[i * 3 + 1] = (b - 0.5) * 9;
      dustPositions[i * 3 + 2] = -2.2 + c * 2.5;
      dustPhases[i] = a * Math.PI * 2;
      dustSizes[i] = 0.7 + b * 1.4;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(dustPhases, 1));
    dustGeo.setAttribute('aSize', new THREE.BufferAttribute(dustSizes, 1));

    const dustUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
    };
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX,
      fragmentShader: DUST_FRAGMENT,
      uniforms: dustUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Scroll & pointer tracking
    let scrollVal = 0;
    const pointerTarget = { x: 0, y: 0 };

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollVal = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    const onPointerMove = (e) => {
      pointerTarget.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerTarget.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateScroll();
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const clock = new THREE.Clock();
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.visibilityState === 'hidden') return;

      const t = clock.getElapsedTime();
      bgUniforms.uTime.value = t;
      bgUniforms.uInnerMode.value = modeRef.current === 'inner' ? 1 : 0;
      bgUniforms.uScroll.value = THREE.MathUtils.lerp(bgUniforms.uScroll.value, scrollVal, 0.08);
      bgUniforms.uPointer.value.x = THREE.MathUtils.lerp(bgUniforms.uPointer.value.x, pointerTarget.x, 0.06);
      bgUniforms.uPointer.value.y = THREE.MathUtils.lerp(bgUniforms.uPointer.value.y, pointerTarget.y, 0.06);

      dustUniforms.uTime.value = t;
      dustUniforms.uScroll.value = bgUniforms.uScroll.value;

      sphereMeshes.forEach((item, idx) => {
        const d = spheresData[idx];
        const wrappedY = (((d.baseY + t * d.speed + scrollVal * 2.4 + 3.6) % 7.2) + 7.2) % 7.2 - 3.6;
        item.mesh.position.x =
          d.baseX + Math.sin(t * 0.45 + d.phase) * 0.22 + bgUniforms.uPointer.value.x * (0.28 + d.radius);
        item.mesh.position.y = wrappedY + bgUniforms.uPointer.value.y * 0.18;
        item.mesh.position.z = d.baseZ;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      bgGeo.dispose();
      bgMat.dispose();
      sphereMat.dispose();
      sphereMeshes.forEach((m) => m.geo.dispose());
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            mode === 'home'
              ? 'linear-gradient(180deg, #BDB4F2 0%, #DFC3F2 36%, #F6C5DF 58%, #344175 100%)'
              : 'radial-gradient(circle at 20% 20%, rgba(37, 99, 235, 0.22), transparent 55%), radial-gradient(circle at 80% 75%, rgba(14, 165, 233, 0.16), transparent 50%), linear-gradient(180deg, #0A1628 0%, #050B16 100%)',
        }}
      />
      {mode === 'home' && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            pastHero ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'linear-gradient(180deg, #0A1628 0%, #060E1F 55%, #041826 100%)',
          }}
        />
      )}
      <div ref={canvasHostRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
};

export default SharedScene;
