"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { projects, type Project } from "@/content/projects";
import { Doctor, type DoctorHandle } from "./Doctor";
import { createMonitor, createWaveDisplay, labelTexture, radialTexture, scanTexture } from "./textures";
import { seeded } from "./random";
import { HALL_END, clamp, poseAt, stops, tour } from "./tour";

const HALL_START = 14;
const HALL_LEN = HALL_START - HALL_END;
const HALL_MID = (HALL_START + HALL_END) / 2;
const HALF_W = 4.3;
const HEIGHT = 3.8;
const SEG = 6;

type Quality = { lite: boolean };

/* ---------- shared helpers ---------- */

/** Soft radial glow drawn in a shader (no texture, so it stays smooth at grazing angles). */
function Glow({
  size,
  color = "#5ce1ff",
  opacity = 0.35,
  additive = true,
  ...rest
}: { size: [number, number]; color?: string; opacity?: number; additive?: boolean } & React.ComponentProps<"mesh">) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity } },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader:
          "uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv; void main(){ float d = length(vUv - 0.5) * 2.0; float a = pow(clamp(1.0 - d, 0.0, 1.0), 1.8) * uOpacity; gl_FragColor = vec4(uColor, a); }",
        transparent: true,
        depthWrite: false,
        blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      }),
    [color, opacity, additive],
  );
  return (
    <mesh material={mat} {...rest}>
      <planeGeometry args={size} />
    </mesh>
  );
}

function InstancedBoxes({
  positions,
  size,
  material,
}: {
  positions: [number, number, number][];
  size: [number, number, number];
  material: THREE.Material;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const [sx, sy, sz] = size;
  const geo = useMemo(() => new THREE.BoxGeometry(sx, sy, sz), [sx, sy, sz]);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    positions.forEach((p, i) => ref.current!.setMatrixAt(i, m.makeTranslation(p[0], p[1], p[2])));
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [positions, geo]);
  return <instancedMesh ref={ref} args={[geo, material, positions.length]} frustumCulled={false} />;
}

const segments = Array.from({ length: Math.ceil(HALL_LEN / SEG) + 1 }, (_, i) => HALL_START - i * SEG);

/* ---------- hallway ---------- */

function Hallway() {
  const mats = useMemo(
    () => ({
      floor: new THREE.MeshStandardMaterial({ color: "#0a1730", roughness: 0.42, metalness: 0.35 }),
      ceiling: new THREE.MeshStandardMaterial({ color: "#060d1c", roughness: 0.9 }),
      glass: new THREE.MeshStandardMaterial({
        color: "#1a3d66",
        transparent: true,
        opacity: 0.16,
        roughness: 0.05,
        metalness: 0.4,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      silver: new THREE.MeshStandardMaterial({ color: "#8fa3bd", roughness: 0.3, metalness: 0.85 }),
      panel: new THREE.MeshBasicMaterial({ color: "#d9f1ff", toneMapped: false }),
      strip: new THREE.MeshBasicMaterial({ color: "#3fd0ff", toneMapped: false }),
    }),
    [],
  );

  const grid = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d")!;
    x.strokeStyle = "rgba(120,200,255,0.35)";
    x.lineWidth = 1;
    x.strokeRect(0.5, 0.5, 127, 127);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set((HALF_W * 2) / 1.5, HALL_LEN / 1.5);
    t.anisotropy = 8;
    return t;
  }, []);


  const ceilingPanels = useMemo(() => segments.map((z) => [0, HEIGHT - 0.02, z] as [number, number, number]), []);
  const mullions = useMemo(
    () => segments.flatMap((z) => [[-HALF_W, HEIGHT / 2, z], [HALF_W, HEIGHT / 2, z]] as [number, number, number][]),
    [],
  );

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, HALL_MID]} material={mats.floor}>
        <planeGeometry args={[HALF_W * 2 + 0.4, HALL_LEN]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, HALL_MID]}>
        <planeGeometry args={[HALF_W * 2, HALL_LEN]} />
        <meshBasicMaterial map={grid} transparent opacity={0.22} depthWrite={false} toneMapped={false} />
      </mesh>
      {/* Reflections of the ceiling lights on the floor */}
      {segments.map((z) => (
        <Glow key={z} size={[4.4, 3.2]} color="#8cd2ff" opacity={0.16} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, z]} />
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HEIGHT, HALL_MID]} material={mats.ceiling}>
        <planeGeometry args={[HALF_W * 2 + 0.4, HALL_LEN]} />
      </mesh>
      <InstancedBoxes positions={ceilingPanels} size={[2.6, 0.03, 1.1]} material={mats.panel} />
      <InstancedBoxes positions={mullions} size={[0.05, HEIGHT, 0.05]} material={mats.silver} />

      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[s * HALF_W, HEIGHT / 2, HALL_MID]} rotation={[0, Math.PI / 2, 0]} material={mats.glass}>
            <planeGeometry args={[HALL_LEN, HEIGHT]} />
          </mesh>
          <mesh position={[s * (HALF_W - 0.06), 0.015, HALL_MID]} material={mats.strip}>
            <boxGeometry args={[0.025, 0.02, HALL_LEN]} />
          </mesh>
          <mesh position={[s * (HALF_W - 0.06), HEIGHT - 0.04, HALL_MID]} material={mats.strip}>
            <boxGeometry args={[0.02, 0.02, HALL_LEN]} />
          </mesh>
          <mesh position={[s * 1.3, HEIGHT - 0.01, HALL_MID]} material={mats.strip}>
            <boxGeometry args={[0.015, 0.01, HALL_LEN]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ---------- wall monitors and floating scans ---------- */

function WallMonitors({ lite }: Quality) {
  const monitor = useMemo(() => createMonitor(), []);
  const scan = useMemo(() => scanTexture(), []);
  const scans = useRef<THREE.Group>(null);
  const frame = useRef(0);

  useFrame((_, dt) => {
    if (tour.reducedMotion) return;
    frame.current++;
    if (frame.current % (lite ? 4 : 2) === 0) monitor.draw();
    scans.current?.children.forEach((c, i) => {
      c.rotation.y += dt * 0.15 * (i % 2 ? 1 : -1);
      c.position.y = 2.3 + Math.sin(performance.now() / 1400 + i) * 0.08;
    });
  });

  const spots = useMemo(
    () => projects.map((_, k) => ({ z: -9 * (k + 1) + 4.2, side: k % 2 === 0 ? -1 : 1 })),
    [],
  );

  return (
    <group>
      {spots.map(({ z, side }) => (
        <group key={z} position={[side * (HALF_W - 0.08), 2.15, z]} rotation={[0, -side * (Math.PI / 2), 0]}>
          <mesh>
            <planeGeometry args={[1.5, 0.75]} />
            <meshBasicMaterial map={monitor.tex} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0, -0.02]}>
            <planeGeometry args={[1.58, 0.83]} />
            <meshStandardMaterial color="#1b2a40" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <group ref={scans}>
        {spots.slice(1, 7).map(({ z, side }, i) => (
          <mesh key={i} position={[-side * 3.3, 2.3, z - 3]}>
            <planeGeometry args={[0.9, 0.9]} />
            <meshBasicMaterial map={scan} transparent opacity={0.55} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- project stations ---------- */

const SCREEN_W = 2.4;
const SCREEN_H = 1.5;

function coverFit(tex: THREE.Texture) {
  const img = tex.image as { width: number; height: number };
  const imgAspect = img.width / img.height;
  const planeAspect = SCREEN_W / SCREEN_H;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (imgAspect > planeAspect) {
    tex.repeat.set(planeAspect / imgAspect, 1);
    tex.offset.set((1 - tex.repeat.x) / 2, 0);
  } else {
    tex.repeat.set(1, imgAspect / planeAspect);
    tex.offset.set(0, (1 - tex.repeat.y) / 2);
  }
}

function StationFrame({ project, index, z, side, screen }: { project: Project; index: number; z: number; side: 1 | -1; screen: React.ReactNode }) {
  const ring = useRef<THREE.Mesh>(null);
  const holo = useRef<THREE.Group>(null);
  const label = useMemo(
    () => labelTexture(String(index + 1).padStart(2, "0"), project.name, project.category),
    [project, index],
  );
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.PlaneGeometry(SCREEN_W + 0.08, SCREEN_H + 0.08)), []);

  useFrame((state) => {
    if (tour.reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (ring.current) ring.current.rotation.z = t * 0.25 * side;
    if (holo.current) holo.current.position.y = 1.95 + Math.sin(t * 0.9 + index) * 0.035;
  });

  return (
    <group position={[side * 2.5, 0, z - 2.1]} rotation={[0, -side * 0.62, 0]}>
      {/* Floor ring */}
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0.4]}>
        <ringGeometry args={[0.95, 1.0, 64, 1, 0, Math.PI * 1.6]} />
        <meshBasicMaterial color="#5ce1ff" transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <Glow size={[3, 3]} opacity={0.22} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0.4]} />

      {/* Console */}
      <mesh position={[0, 0.45, 0.55]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[1.5, 0.08, 0.6]} />
        <meshStandardMaterial color="#132643" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.495, 0.55]} rotation={[-0.25 - Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.38, 0.5]} />
        <meshBasicMaterial color="#5ce1ff" transparent opacity={0.14} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.22, 0.6]}>
        <boxGeometry args={[0.12, 0.44, 0.12]} />
        <meshStandardMaterial color="#8fa3bd" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* Holographic display */}
      <group ref={holo} position={[0, 1.95, 0]}>
        <Glow size={[SCREEN_W + 1.2, SCREEN_H + 1.2]} opacity={0.22} position={[0, 0, -0.04]} />
        <mesh position={[0, 0, -0.015]}>
          <planeGeometry args={[SCREEN_W + 0.08, SCREEN_H + 0.08]} />
          <meshBasicMaterial color="#04101f" />
        </mesh>
        {screen}
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#7fe6ff" transparent opacity={0.85} />
        </lineSegments>
        <mesh position={[-0.02, SCREEN_H / 2 + 0.42, 0]}>
          <planeGeometry args={[2.4, 0.6]} />
          <meshBasicMaterial map={label} transparent toneMapped={false} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

function ImageScreen({ project }: { project: Project }) {
  const urls = project.images.slice(0, 3).map((i) => i.src);
  const textures = useLoader(THREE.TextureLoader, urls);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useMemo(() => textures.forEach(coverFit), [textures]);
  useFrame((state) => {
    if (!mat.current || textures.length < 2 || tour.reducedMotion) return;
    const i = Math.floor(state.clock.elapsedTime / 5) % textures.length;
    if (mat.current.map !== textures[i]) {
      mat.current.map = textures[i];
      mat.current.needsUpdate = true;
    }
  });
  return (
    <mesh>
      <planeGeometry args={[SCREEN_W, SCREEN_H]} />
      <meshBasicMaterial ref={mat} map={textures[0]} toneMapped={false} color="#e6f0ff" />
    </mesh>
  );
}

function WaveScreen({ lite }: Quality) {
  const wave = useMemo(() => createWaveDisplay(), []);
  const n = useRef(0);
  useFrame((state) => {
    if (tour.reducedMotion) return;
    if (++n.current % (lite ? 3 : 2) === 0) wave.draw(state.clock.elapsedTime);
  });
  return (
    <mesh>
      <planeGeometry args={[SCREEN_W, SCREEN_H]} />
      <meshBasicMaterial map={wave.tex} toneMapped={false} />
    </mesh>
  );
}

function Stations({ lite }: Quality) {
  return (
    <>
      {projects.map((p, k) => {
        const stop = stops.find((s) => s.id === p.slug)!;
        const side = stop.side as 1 | -1;
        return (
          <StationFrame
            key={p.slug}
            project={p}
            index={k}
            z={stop.z}
            side={side}
            screen={p.images.length ? <ImageScreen project={p} /> : <WaveScreen lite={lite} />}
          />
        );
      })}
    </>
  );
}

/* ---------- themed zones after the stations ---------- */

function Zones() {
  const lab = stops.find((s) => s.kind === "lab")!.z;
  const interests = stops.find((s) => s.kind === "interests")!.z;
  const timeline = stops.find((s) => s.kind === "timeline")!.z;
  const finale = stops.find((s) => s.kind === "finale")!.z;

  const spinners = useRef<THREE.Group>(null);
  const finaleRing = useRef<THREE.Group>(null);
  const network = useRef<THREE.Group>(null);
  const scan = useMemo(() => scanTexture(), []);

  const wire = useMemo(() => new THREE.MeshBasicMaterial({ color: "#5ce1ff", wireframe: true, transparent: true, opacity: 0.55, toneMapped: false }), []);
  const tableTop = useMemo(() => new THREE.MeshBasicMaterial({ color: "#5ce1ff", transparent: true, opacity: 0.16, toneMapped: false }), []);
  const metal = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1a2c47", metalness: 0.8, roughness: 0.25 }), []);

  // A loose neural/molecular network for the interests zone.
  const nodes = useMemo(() => {
    const r = (s: number) => {
      const x = Math.sin(s * 999.7) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: 34 }, (_, i) => new THREE.Vector3((r(i) - 0.5) * 6.4, 1.4 + r(i + 50) * 1.9, (r(i + 100) - 0.5) * 5));
  }, []);
  const links = useMemo(() => {
    const pts: number[] = [];
    nodes.forEach((a, i) =>
      nodes.forEach((b, j) => {
        if (j > i && a.distanceTo(b) < 1.7) pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
      }),
    );
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [nodes]);

  useFrame((state, dt) => {
    if (tour.reducedMotion) return;
    spinners.current?.children.forEach((c, i) => {
      c.rotation.y += dt * (0.4 + i * 0.1);
      c.rotation.x += dt * 0.15;
    });
    if (finaleRing.current) finaleRing.current.children.forEach((c, i) => (c.rotation.z += dt * (i ? -0.12 : 0.08)));
    if (network.current) network.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.25;
  });

  const tables: [number, number][] = [
    [-2.1, lab - 1.5],
    [2.1, lab - 1.5],
    [-2.1, lab - 5.5],
    [2.1, lab - 5.5],
  ];

  return (
    <group>
      {/* Research workstations */}
      {tables.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.9, 0]} material={metal}>
            <boxGeometry args={[1.7, 0.06, 1]} />
          </mesh>
          <mesh position={[0, 0.935, 0]} rotation={[-Math.PI / 2, 0, 0]} material={tableTop}>
            <planeGeometry args={[1.55, 0.86]} />
          </mesh>
          <mesh position={[0, 0.45, 0]} material={metal}>
            <boxGeometry args={[0.14, 0.9, 0.5]} />
          </mesh>
          <Glow size={[2.6, 2.6]} opacity={0.2} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.94, 0]} />
        </group>
      ))}
      <group ref={spinners}>
        <mesh position={[-2.1, 1.55, lab - 1.5]} material={wire}>
          <icosahedronGeometry args={[0.36, 1]} />
        </mesh>
        <mesh position={[2.1, 1.55, lab - 1.5]} material={wire}>
          <torusKnotGeometry args={[0.24, 0.07, 80, 8]} />
        </mesh>
        <mesh position={[-2.1, 1.6, lab - 5.5]}>
          <planeGeometry args={[0.9, 0.9]} />
          <meshBasicMaterial map={scan} transparent opacity={0.8} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh position={[2.1, 1.55, lab - 5.5]} material={wire}>
          <sphereGeometry args={[0.34, 14, 10]} />
        </mesh>
      </group>

      {/* Interests: a floating network */}
      <group ref={network} position={[0, 0, interests - 3]}>
        <lineSegments geometry={links}>
          <lineBasicMaterial color="#5ce1ff" transparent opacity={0.28} />
        </lineSegments>
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[i % 5 === 0 ? 0.06 : 0.035, 10, 8]} />
            <meshBasicMaterial color={i % 3 ? "#5ce1ff" : "#2dd4bf"} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* Timeline: light pillars */}
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i}>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 3.2, 1.6, timeline + 4 - i * 2.4]}>
              <boxGeometry args={[0.04, 3.2, 0.04]} />
              <meshBasicMaterial color="#9feaff" transparent opacity={0.6 - i * 0.06} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Finale: holographic ring and platform */}
      <group ref={finaleRing} position={[0, 2.35, finale - 2.6]}>
        <mesh>
          <torusGeometry args={[2.1, 0.025, 12, 160]} />
          <meshBasicMaterial color="#9feaff" toneMapped={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[1.75, 1.78, 96, 1, 0, Math.PI * 1.4]} />
          <meshBasicMaterial color="#2dd4bf" transparent opacity={0.8} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
        <Glow size={[6.5, 6.5]} opacity={0.25} position={[0, 0, -0.05]} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, finale]}>
        <ringGeometry args={[1.1, 1.16, 96]} />
        <meshBasicMaterial color="#5ce1ff" transparent opacity={0.7} toneMapped={false} />
      </mesh>
      <mesh position={[0, HEIGHT / 2, HALL_END + 0.5]}>
        <planeGeometry args={[HALF_W * 2, HEIGHT]} />
        <meshStandardMaterial color="#0b1a33" roughness={0.6} />
      </mesh>
    </group>
  );
}

/* ---------- particles ---------- */

function Particles({ lite }: Quality) {
  const count = lite ? 260 : 900;
  const ref = useRef<THREE.Points>(null);
  const sprite = useMemo(() => radialTexture("rgba(255,255,255,1)"), []);
  const { positions, speeds } = useMemo(() => {
    const rand = seeded(7);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * HALF_W * 2;
      positions[i * 3 + 1] = rand() * HEIGHT;
      positions[i * 3 + 2] = HALL_START - rand() * HALL_LEN;
      speeds[i] = 0.04 + rand() * 0.12;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, dt) => {
    if (!ref.current || tour.reducedMotion) return;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      if (arr[i * 3 + 1] > HEIGHT) arr[i * 3 + 1] = 0;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        color="#8fe8ff"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ---------- doctor + camera ---------- */

function Rig({ lite }: Quality) {
  const doctor = useRef<DoctorHandle>(null);
  const rim = useRef<THREE.PointLight>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const s = useRef({
    x: 0,
    z: -6,
    face: 0,
    phase: 0,
    amp: 0,
    look: new THREE.Vector3(-1.4, 1.2, -6),
    init: false,
  });

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const st = s.current;
    const reduce = tour.reducedMotion;

    if (reduce) tour.intro = 1;
    else tour.intro = Math.min(1, tour.intro + dt / 3.4);
    const introK = 1 - (1 - tour.intro) ** 2.2;

    const pose = poseAt(tour.t);
    const tz = pose.z - (1 - introK) * 6 * clamp(1 - tour.t);
    const tx = pose.x;

    const k = reduce ? 1 : 1 - Math.exp(-dt * 3.4);
    const px = st.x;
    const pz = st.z;
    st.x += (tx - st.x) * k;
    st.z += (tz - st.z) * k;
    st.face += (pose.face - st.face) * (reduce ? 1 : 1 - Math.exp(-dt * 4.5));

    const dist = Math.hypot(st.x - px, st.z - pz);
    st.phase += dist * 4.4;
    const target = reduce ? 0 : clamp(dist / dt / 1.0);
    st.amp += (target - st.amp) * (1 - Math.exp(-dt * 7));

    const d = doctor.current;
    if (d?.group) {
      d.group.position.set(st.x, 0, st.z);
      d.group.rotation.y = st.face;
      d.animate(st.phase, st.amp, state.clock.elapsedTime);
    }
    shadowRef.current?.position.set(st.x, 0.01, st.z);
    rim.current?.position.set(st.x - 0.8, 2.4, st.z - 1.4);

    const px2 = lite || reduce ? 0 : state.pointer.x * 0.25;
    const py2 = lite || reduce ? 0 : state.pointer.y * 0.12;
    const camera = state.camera as THREE.PerspectiveCamera;
    const cam = camera;
    const fov = state.size.width / state.size.height < 0.9 ? 58 : state.size.width < 1100 ? 46 : 40;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    // On portrait screens text panels fill the width, so centre the doctor and keep him low in frame.
    const narrow = state.size.width / state.size.height < 0.9;
    const sx = narrow ? 0.2 : 1;
    const camTarget = new THREE.Vector3(st.x + pose.cam[0] * sx + px2, pose.cam[1] + py2, st.z + pose.cam[2] + (narrow ? 1.5 : 0));
    const lookTarget = new THREE.Vector3(st.x + pose.look[0] * sx, pose.look[1] + (narrow ? 0.9 : 0), st.z + pose.look[2]);
    if (!st.init || reduce) {
      camera.position.copy(camTarget);
      st.look.copy(lookTarget);
      st.init = true;
    } else {
      const ck = 1 - Math.exp(-dt * 2.6);
      camera.position.lerp(camTarget, ck);
      st.look.lerp(lookTarget, ck);
    }
    camera.lookAt(st.look);
  });

  return (
    <>
      <Doctor ref={doctor} />
      <Glow ref={shadowRef} size={[1.2, 1.2]} color="#000000" opacity={0.7} additive={false} rotation={[-Math.PI / 2, 0, 0]} />
      <pointLight ref={rim} color="#5ce1ff" intensity={9} distance={7} decay={1.6} />
    </>
  );
}

function Ready() {
  useEffect(() => {
    window.dispatchEvent(new Event("lab-ready"));
  }, []);
  return null;
}

export default function LabScene({ lite }: Quality) {
  return (
    <Canvas
      dpr={lite ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !lite, powerPreference: "high-performance" }}
      camera={{ position: [-1.5, 1.5, 4], fov: 40, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <color attach="background" args={["#040a18"]} />
      <fogExp2 attach="fog" args={["#050d1f", lite ? 0.06 : 0.048]} />
      <hemisphereLight args={["#c8e2ff", "#081224", 1.1]} />
      <directionalLight position={[3, 6, 5]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-4, 3, -2]} intensity={0.5} color="#7fd8ff" />
      <Hallway />
      <WallMonitors lite={lite} />
      <Zones />
      <Particles lite={lite} />
      <Rig lite={lite} />
      <Suspense fallback={null}>
        <Stations lite={lite} />
        <Ready />
      </Suspense>
    </Canvas>
  );
}
