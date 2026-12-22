"use client";

import { useTexture } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import type { Obra } from "@/data/obras";

/**
 * Calesita 3D (ref. Sybiosme), solo desktop.
 * Las obras son planos rectos dispuestos en círculo, cada uno con la
 * proporción real de la obra. Giran con el scroll y también arrastrando;
 * la vuelta es continua. Sin curvatura, desenfoque ni distorsión.
 * Se carga de forma diferida (dynamic import, sin SSR) desde ObrasSection.
 */

const CARD_H = 2.35;
const MAX_W = 1.8;
const GAP = 0.45;
/** sube el anillo para acercar las obras al título de la sección */
const LIFT = 0.45;

type CardProps = {
  obra: Obra;
  angle: number;
  radius: number;
  dragged: MutableRefObject<boolean>;
  onSelect: () => void;
};

function Card({ obra, angle, radius, dragged, onSelect }: CardProps) {
  const texture = useTexture(obra.thumb ?? obra.fotos[0].src);
  const width = Math.min(CARD_H * obra.fotos[0].ratio, MAX_W);

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  const setCursor = (v: boolean) => (document.body.style.cursor = v ? "pointer" : "");

  return (
    <mesh
      position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]}
      rotation-y={angle}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        if (dragged.current) return; // fue un arrastre, no un clic
        onSelect();
      }}
      onPointerOver={() => setCursor(true)}
      onPointerOut={() => setCursor(false)}
    >
      <planeGeometry args={[width, CARD_H]} />
      <meshBasicMaterial map={texture} toneMapped={false} side={THREE.FrontSide} />
    </mesh>
  );
}

type SceneProps = {
  obras: Obra[];
  /** Avance del scroll de la sección (0 a 1) */
  progress: MutableRefObject<number>;
  /** Giro extra por arrastre o flechas, medido en obras (1 = una obra) */
  offset: MutableRefObject<number>;
  dragged: MutableRefObject<boolean>;
  /** Cuántas obras gira el scroll completo de la sección */
  scrollTurns: number;
  onActive: (i: number) => void;
  onSelect: (i: number) => void;
};

function Ring({ obras, progress, offset, dragged, scrollTurns, onActive, onSelect }: SceneProps) {
  const group = useRef<THREE.Group>(null);
  const current = useRef(0);
  const lastActive = useRef(-1);

  const n = obras.length;
  const slots = Math.max(n, 6);
  const step = (Math.PI * 2) / slots;
  // radio para que las obras más anchas queden separadas por GAP
  const radius = (MAX_W + GAP) / (2 * Math.tan(step / 2));

  useFrame((_, dt) => {
    const position = progress.current * scrollTurns + offset.current; // en obras
    const target = -position * step;
    current.current += (target - current.current) * (1 - Math.exp(-dt * 6));
    if (group.current) group.current.rotation.y = current.current;

    const raw = Math.round(-current.current / step);
    const active = ((raw % n) + n) % n;
    if (active !== lastActive.current) {
      lastActive.current = active;
      onActive(active);
    }
  });

  return (
    <group ref={group} position={[0, LIFT, -radius]}>
      {obras.map((o, i) => (
        <Card key={o.slug} obra={o} angle={i * step} radius={radius} dragged={dragged} onSelect={() => onSelect(i)} />
      ))}
    </group>
  );
}

export default function ObrasCarousel3D(props: SceneProps & { active: boolean }) {
  const { active, ...scene } = props;
  // Precarga de texturas
  useEffect(() => {
    scene.obras.forEach((o) => useTexture.preload(o.thumb ?? o.fotos[0].src));
  }, [scene.obras]);

  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 32, position: [0, 0, 7.4], near: 0.1, far: 50 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <Ring {...scene} />
      </Suspense>
    </Canvas>
  );
}
