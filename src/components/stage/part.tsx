"use client";

import { useFrame } from "@react-three/fiber";
import { useRef, type ReactNode, type RefObject } from "react";
import { MathUtils, type Group } from "three";

export type Vec3 = [number, number, number];

/** SVG koordinatasini (100x100) 3D birlikka o‘giradi: ikkala ko‘rinish ustma-ust tushadi. */
export const at = (x: number, y: number, z = 0): Vec3 => [(x - 50) / 20, (50 - y) / 20, z];

/** Canvas qutidan 1.5 barobar katta: 7.5 birlik balandlik ko‘rinadi. */
export const CAMERA = { position: [0, 0, 16.24] as Vec3, fov: 26 };

const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-6.5 * t) * Math.cos(9 * t));

/** 3D kelganda sahna bir zum bo‘laklarga ajralib, qayta yig‘iladi. */
function burstAmount(time: number, order: number) {
  const out = MathUtils.smoothstep(time, 0.35, 0.7);
  return out * (1 - spring((time - 0.8 - order * 0.08) / 0.75));
}

interface Props {
  home: Vec3;
  burst: Vec3;
  turn: Vec3;
  order: number;
  clock: RefObject<number>;
  /** Yig‘ilgandan keyin yengil suzib turish balandligi */
  float?: number;
  children: ReactNode;
}

export function Part({ home, burst, turn, order, clock, float = 0, children }: Props) {
  const ref = useRef<Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const t = clock.current;
    const b = burstAmount(t, order);
    const bob = Math.sin(t * 0.9 + order * 1.7) * float * MathUtils.smoothstep(t, 1.2, 3);
    g.position.set(home[0] + burst[0] * b, home[1] + burst[1] * b + bob, home[2] + burst[2] * b);
    g.rotation.set(turn[0] * b, turn[1] * b, turn[2] * b);
  });
  return (
    <group ref={ref} position={home}>
      {children}
    </group>
  );
}
