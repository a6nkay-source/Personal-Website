"use client";

import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * A stylised researcher in a lab coat, built from simple surfaces so it stays
 * light and loads instantly. Faceless by design (gallery-mannequin style) to
 * avoid an uncanny face. Model faces +Z; ~1.85 units tall.
 */

export type DoctorHandle = {
  /** phase: walk-cycle angle; amp: 0 idle → 1 full stride; time: seconds. */
  animate: (phase: number, amp: number, time: number) => void;
  group: THREE.Group | null;
};

function useMaterials() {
  return useMemo(
    () => ({
      coat: new THREE.MeshStandardMaterial({ color: "#eef2f8", roughness: 0.55, metalness: 0.02, side: THREE.DoubleSide }),
      scrubs: new THREE.MeshStandardMaterial({ color: "#1d4a63", roughness: 0.75 }),
      trousers: new THREE.MeshStandardMaterial({ color: "#13243d", roughness: 0.7 }),
      skin: new THREE.MeshStandardMaterial({ color: "#b98b6c", roughness: 0.62 }),
      hair: new THREE.MeshStandardMaterial({ color: "#16110e", roughness: 0.85 }),
      shoes: new THREE.MeshStandardMaterial({ color: "#0b1018", roughness: 0.35, metalness: 0.2 }),
      steel: new THREE.MeshStandardMaterial({ color: "#c3cfdf", roughness: 0.22, metalness: 0.9 }),
      lens: new THREE.MeshStandardMaterial({ color: "#0c1626", roughness: 0.1, metalness: 0.6 }),
      badge: new THREE.MeshBasicMaterial({ color: "#5ce1ff", toneMapped: false }),
    }),
    [],
  );
}

function useGeometries() {
  return useMemo(() => {
    // Coat: a lathe from shoulders to just above the knee, open at the front.
    const profile = [
      [0.07, 0.7],
      [0.2, 0.66],
      [0.235, 0.6],
      [0.235, 0.42],
      [0.215, 0.2],
      [0.225, 0.0],
      [0.255, -0.25],
      [0.285, -0.48],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const coat = new THREE.LatheGeometry(profile, 40, 0.32, Math.PI * 2 - 0.64);
    coat.scale(1, 1, 0.72);
    coat.computeVertexNormals();

    const hair = new THREE.SphereGeometry(0.118, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.52);
    return {
      coat,
      hair,
      head: new THREE.SphereGeometry(0.108, 32, 24),
      torso: new THREE.CapsuleGeometry(0.17, 0.3, 8, 20),
      pelvis: new THREE.SphereGeometry(0.17, 24, 16),
      thigh: new THREE.CapsuleGeometry(0.072, 0.3, 6, 14),
      shin: new THREE.CapsuleGeometry(0.058, 0.32, 6, 14),
      foot: new THREE.CapsuleGeometry(0.05, 0.14, 6, 12),
      upper: new THREE.CapsuleGeometry(0.058, 0.2, 6, 14),
      fore: new THREE.CapsuleGeometry(0.05, 0.18, 6, 14),
      hand: new THREE.SphereGeometry(0.045, 16, 12),
      neck: new THREE.CylinderGeometry(0.048, 0.055, 0.12, 16),
      steth: new THREE.TorusGeometry(0.135, 0.011, 8, 40, Math.PI * 1.25),
      tube: new THREE.CylinderGeometry(0.009, 0.009, 0.22, 8),
      disc: new THREE.CylinderGeometry(0.03, 0.03, 0.014, 20),
      lensBar: new THREE.BoxGeometry(0.17, 0.028, 0.02),
      badge: new THREE.PlaneGeometry(0.055, 0.075),
      collar: new THREE.TorusGeometry(0.09, 0.022, 8, 24, Math.PI * 1.3),
    };
  }, []);
}

export const Doctor = forwardRef<DoctorHandle>(function Doctor(_, ref) {
  const m = useMaterials();
  const g = useGeometries();

  const root = useRef<THREE.Group>(null);
  const hips = useRef<THREE.Group>(null);
  const spine = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const coat = useRef<THREE.Mesh>(null);
  const hipL = useRef<THREE.Group>(null);
  const hipR = useRef<THREE.Group>(null);
  const kneeL = useRef<THREE.Group>(null);
  const kneeR = useRef<THREE.Group>(null);
  const shL = useRef<THREE.Group>(null);
  const shR = useRef<THREE.Group>(null);
  const elL = useRef<THREE.Group>(null);
  const elR = useRef<THREE.Group>(null);

  useImperativeHandle(ref, () => ({
    get group() {
      return root.current;
    },
    animate(phase, amp, time) {
      if (!hips.current || !spine.current) return;
      const s = Math.sin(phase);
      const c = Math.cos(phase);
      const breathe = Math.sin(time * 1.7);

      // Legs: hips swing, knees bend during the forward swing.
      const swing = 0.46 * amp;
      hipL.current!.rotation.x = -swing * s;
      hipR.current!.rotation.x = swing * s;
      kneeL.current!.rotation.x = amp * (0.12 + 0.75 * Math.max(0, c));
      kneeR.current!.rotation.x = amp * (0.12 + 0.75 * Math.max(0, -c));

      // Arms swing opposite to the legs, elbows soften.
      const idleArm = (1 - amp) * 0.02 * breathe;
      shL.current!.rotation.x = 0.36 * amp * s + idleArm;
      shR.current!.rotation.x = -0.36 * amp * s + idleArm;
      elL.current!.rotation.x = -(0.18 + 0.22 * amp * Math.max(0, s));
      elR.current!.rotation.x = -(0.18 + 0.22 * amp * Math.max(0, -s));

      // Body: bob twice per stride, slight twist and lean.
      hips.current.position.y = 0.94 + amp * 0.028 * Math.cos(2 * phase) - amp * 0.012;
      hips.current.rotation.y = 0.07 * amp * s;
      spine.current.rotation.y = -0.1 * amp * s;
      spine.current.rotation.x = 0.05 * amp;
      spine.current.scale.set(1 + 0.006 * breathe * (1 - amp), 1 + 0.008 * breathe * (1 - amp), 1);
      head.current!.rotation.y = 0.05 * amp * s + (1 - amp) * 0.06 * Math.sin(time * 0.5);
      head.current!.rotation.x = -0.04 * amp;
      coat.current!.rotation.x = -0.05 * amp - 0.02 * amp * Math.abs(c);
    },
  }));

  const leg = (side: 1 | -1, hipRef: typeof hipL, kneeRef: typeof kneeL) => (
    <group ref={hipRef} position={[side * 0.098, -0.02, 0]}>
      <mesh geometry={g.thigh} material={m.trousers} position={[0, -0.22, 0]} castShadow />
      <group ref={kneeRef} position={[0, -0.44, 0]}>
        <mesh geometry={g.shin} material={m.trousers} position={[0, -0.21, 0]} />
        <mesh geometry={g.foot} material={m.shoes} position={[0, -0.445, 0.055]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 1, 0.75]} />
      </group>
    </group>
  );

  const arm = (side: 1 | -1, shRef: typeof shL, elRef: typeof elL) => (
    <group ref={shRef} position={[side * 0.245, 0.585, 0]} rotation={[0, 0, side * 0.07]}>
      <mesh geometry={g.upper} material={m.coat} position={[0, -0.15, 0]} />
      <group ref={elRef} position={[0, -0.3, 0]}>
        <mesh geometry={g.fore} material={m.coat} position={[0, -0.13, 0]} />
        <mesh geometry={g.hand} material={m.skin} position={[0, -0.29, 0.005]} scale={[0.85, 1.15, 0.7]} />
      </group>
    </group>
  );

  return (
    <group ref={root}>
      <group ref={hips} position={[0, 0.94, 0]}>
        <mesh geometry={g.pelvis} material={m.trousers} scale={[1, 0.62, 0.72]} />
        {leg(1, hipL, kneeL)}
        {leg(-1, hipR, kneeR)}

        <group ref={spine} position={[0, 0.04, 0]}>
          <mesh geometry={g.torso} material={m.scrubs} position={[0, 0.32, 0]} scale={[1.12, 1, 0.74]} />
          <mesh ref={coat} geometry={g.coat} material={m.coat} />
          <mesh geometry={g.collar} material={m.coat} position={[0, 0.685, 0.005]} rotation={[Math.PI / 2 + 0.25, 0, Math.PI * 0.35 + Math.PI]} />

          {/* Stethoscope */}
          <mesh geometry={g.steth} material={m.steel} position={[0, 0.63, 0.03]} rotation={[Math.PI / 2 + 0.55, 0, Math.PI + Math.PI * 0.375]} />
          <mesh geometry={g.tube} material={m.steel} position={[0.075, 0.5, 0.12]} rotation={[0.12, 0, 0.08]} />
          <mesh geometry={g.disc} material={m.steel} position={[0.083, 0.385, 0.133]} rotation={[Math.PI / 2 - 0.1, 0, 0]} />

          {/* ID badge */}
          <mesh geometry={g.badge} material={m.badge} position={[-0.11, 0.44, 0.168]} rotation={[-0.08, -0.2, 0]} />

          {arm(1, shL, elL)}
          {arm(-1, shR, elR)}

          <mesh geometry={g.neck} material={m.skin} position={[0, 0.73, 0]} />
          <group ref={head} position={[0, 0.88, 0.005]}>
            <mesh geometry={g.head} material={m.skin} scale={[0.92, 1.1, 1]} />
            <mesh geometry={g.hair} material={m.hair} position={[0, 0.012, -0.012]} rotation={[-0.25, 0, 0]} scale={[0.95, 1.1, 1.04]} />
            <mesh geometry={g.lensBar} material={m.lens} position={[0, 0.012, 0.097]} />
          </group>
        </group>
      </group>
    </group>
  );
});
