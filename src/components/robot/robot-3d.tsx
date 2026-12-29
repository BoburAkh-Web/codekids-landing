"use client";

import { RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { MathUtils, type Group } from "three";

export type RobotAction = "wave" | "jump" | "spin" | "hello";
export interface RobotCommand {
  type: RobotAction;
  id: number;
}
export interface Gaze {
  x: number;
  y: number;
}

type Vec3 = [number, number, number];

const NAVY = "#353b65";
const CREAM = "#fff7ec";
const YELLOW = "#ffc233";

/** SVG robot koordinatasini (100x100) 3D birlikka o‘giradi: ikkalasi ustma-ust tushadi. */
const at = (x: number, y: number, z = 0): Vec3 => [(x - 50) / 20, (50 - y) / 20, z];

const spring = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-6.5 * t) * Math.cos(9 * t));

/** 3D kelganda robot bir zum bo‘laklarga ajralib, qayta yig‘iladi. */
function burstAmount(time: number, order: number) {
  const out = MathUtils.smoothstep(time, 0.35, 0.7);
  return out * (1 - spring((time - 0.8 - order * 0.08) / 0.75));
}

function Mat({ color, metal = 0.1 }: { color: string; metal?: number }) {
  return <meshStandardMaterial color={color} roughness={0.42} metalness={metal} />;
}

interface PartProps {
  home: Vec3;
  burst: Vec3;
  turn: Vec3;
  order: number;
  clock: RefObject<number>;
  children: ReactNode;
}

function Part({ home, burst, turn, order, clock, children }: PartProps) {
  const ref = useRef<Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const b = burstAmount(clock.current, order);
    g.position.set(home[0] + burst[0] * b, home[1] + burst[1] * b, home[2] + burst[2] * b);
    g.rotation.set(turn[0] * b, turn[1] * b, turn[2] * b);
  });
  return (
    <group ref={ref} position={home}>
      {children}
    </group>
  );
}

function Arm({ dx, dy }: { dx: number; dy: number }) {
  const length = Math.hypot(dx, dy);
  return (
    <>
      <mesh position={[dx / 2, dy / 2, 0]} rotation={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, length, 16]} />
        <Mat color={NAVY} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.21, 20, 16]} />
        <Mat color={YELLOW} />
      </mesh>
      <mesh position={[dx, dy, 0]}>
        <sphereGeometry args={[0.27, 20, 16]} />
        <Mat color={NAVY} />
      </mesh>
    </>
  );
}

function Wheel() {
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.46, 0.46, 1.1, 32]} />
        <Mat color={NAVY} />
      </mesh>
      <mesh position={[0, 0.57, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.06, 20]} />
        <Mat color={CREAM} />
      </mesh>
    </group>
  );
}

function Robot({ gaze, command, onReady }: { gaze: RefObject<Gaze>; command: RobotCommand | null; onReady: () => void }) {
  const clock = useRef(0);
  const root = useRef<Group>(null);
  const head = useRef<Group>(null);
  const pupils = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const armR = useRef<Group>(null);
  const armL = useRef<Group>(null);
  const started = useRef<Record<"wave" | "jump" | "spin", number>>({ wave: -10, jump: -10, spin: -10 });
  const frames = useRef(0);

  useEffect(() => {
    if (!command) return;
    const s = started.current;
    if (command.type === "hello") {
      s.wave = clock.current;
      s.jump = clock.current;
    } else {
      s[command.type] = clock.current;
    }
  }, [command]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    clock.current += delta;
    const t = clock.current;
    frames.current += 1;
    if (frames.current === 2) onReady();

    const r = root.current;
    if (r) {
      const jump = MathUtils.clamp((t - started.current.jump) / 0.8, 0, 1);
      const hop = Math.sin(jump * Math.PI);
      const squash = jump > 0 && jump < 1 ? Math.cos(jump * Math.PI * 4) * 0.045 * (1 - hop) : 0;
      const breath = Math.sin(t * 1.75);
      r.position.y = breath * 0.045 + hop * 1.15;
      r.scale.set(1 + squash, 1 + breath * 0.008 - squash, 1 + squash);
      const spin = MathUtils.clamp((t - started.current.spin) / 1, 0, 1);
      const turn = 1 - Math.pow(1 - spin, 3);
      r.rotation.y = turn * Math.PI * 2 + gaze.current.x * 0.14;
    }
    if (head.current) {
      head.current.rotation.y = MathUtils.damp(head.current.rotation.y, gaze.current.x * 0.5, 7, delta);
      head.current.rotation.x = MathUtils.damp(head.current.rotation.x, gaze.current.y * 0.3, 7, delta);
    }
    if (pupils.current) {
      pupils.current.position.x = MathUtils.damp(pupils.current.position.x, gaze.current.x * 0.09, 12, delta);
      pupils.current.position.y = MathUtils.damp(pupils.current.position.y, -gaze.current.y * 0.09, 12, delta);
    }
    if (eyes.current) {
      const blink = t % 4.6;
      eyes.current.scale.y = blink < 0.16 && t > 3 ? 0.12 : 1;
    }
    const wave = t - started.current.wave;
    if (armR.current) {
      const target = wave < 1.4 ? 0.15 + Math.sin(wave * 13) * 0.5 : Math.sin(t * 1.75) * 0.04;
      armR.current.rotation.z = MathUtils.damp(armR.current.rotation.z, target, 18, delta);
    }
    if (armL.current) armL.current.rotation.z = Math.sin(t * 1.75 + 1) * 0.05;
  });

  return (
    <group ref={root}>
      <Part clock={clock} order={0} home={at(50, 64)} burst={[0, -0.5, 0.4]} turn={[0.4, 0.6, 0]}>
        <RoundedBox args={[2.6, 1.4, 1.5]} radius={0.3} smoothness={4}>
          <Mat color={NAVY} />
        </RoundedBox>
        <mesh position={[0, 0, 0.74]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.42, 0.14, 32]} />
          <Mat color={YELLOW} />
        </mesh>
        <mesh position={[0, 0, 0.8]} scale={[1, 1, 0.5]}>
          <sphereGeometry args={[0.16, 20, 16]} />
          <Mat color={NAVY} />
        </mesh>
      </Part>

      <Part clock={clock} order={1} home={at(33, 86, 0.05)} burst={[-1.2, -0.3, 0.6]} turn={[0, 0, 3]}>
        <Wheel />
      </Part>
      <Part clock={clock} order={2} home={at(67, 86, 0.05)} burst={[1.2, -0.3, 0.6]} turn={[0, 0, -3]}>
        <Wheel />
      </Part>

      <Part clock={clock} order={3} home={at(26, 56)} burst={[-0.9, 0.5, 0.3]} turn={[0, 0, 2.4]}>
        <group ref={armL}>
          <Arm dx={-0.75} dy={0.7} />
        </group>
      </Part>
      <Part clock={clock} order={4} home={at(74, 56)} burst={[0.9, 0.6, 0.3]} turn={[0, 0, -2.4]}>
        <group ref={armR}>
          <Arm dx={0.75} dy={0.9} />
        </group>
      </Part>

      <Part clock={clock} order={5} home={at(50, 32)} burst={[0, 0.9, 0.4]} turn={[0.3, -1.2, 0.5]}>
        <group ref={head}>
          <RoundedBox args={[2.2, 1.4, 1.4]} radius={0.36} smoothness={4}>
            <Mat color={NAVY} />
          </RoundedBox>
          <group ref={eyes} position={[0, 0.05, 0.68]}>
            {[-0.45, 0.45].map((x) => (
              <mesh key={x} position={[x, 0, 0]} scale={[1, 1, 0.4]}>
                <sphereGeometry args={[0.26, 24, 18]} />
                <Mat color={CREAM} />
              </mesh>
            ))}
            <group ref={pupils} position={[0, 0, 0.09]}>
              {[-0.45, 0.45].map((x) => (
                <mesh key={x} position={[x, 0, 0]} scale={[1, 1, 0.35]}>
                  <sphereGeometry args={[0.12, 16, 12]} />
                  <Mat color="#2d3250" />
                </mesh>
              ))}
            </group>
          </group>
          <mesh position={[0, -0.4, 0.69]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.075, 0.55, 6, 12]} />
            <Mat color={YELLOW} />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.09, 0.11, 0.5, 14]} />
            <Mat color={NAVY} />
          </mesh>
          <mesh position={[0, 1.24, 0]}>
            <sphereGeometry args={[0.24, 20, 16]} />
            <Mat color={CREAM} />
          </mesh>
        </group>
      </Part>
    </group>
  );
}

interface Props {
  active: boolean;
  gaze: RefObject<Gaze>;
  command: RobotCommand | null;
  onReady: () => void;
  onLost: () => void;
}

export default function Robot3D({ active, gaze, command, onReady, onLost }: Props) {
  return (
    <Canvas
      flat
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      // 7.5 birlik balandlik ko‘rinadi: canvas robot qutisidan 1.5 barobar katta
      camera={{ position: [0, 0, 16.24], fov: 26 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost, { once: true })}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[-4, 7, 8]} intensity={2.2} />
      <directionalLight position={[6, 1, 3]} intensity={0.9} color="#ffd98a" />
      <Robot gaze={gaze} command={command} onReady={onReady} />
    </Canvas>
  );
}
