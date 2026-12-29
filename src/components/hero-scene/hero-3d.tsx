"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { ExtrudeGeometry, MathUtils, Quaternion, Shape, Vector3, type Group, type Mesh } from "three";
import { at, CAMERA, Part } from "@/components/stage/part";
import type { Gaze } from "@/components/stage/use-stage";
import { home } from "@/content/home";
import { heroFrame } from "@/lib/hero-timeline";
import { Face, loadFonts, paintBrowser, paintCommand, paintEditor, paintReply, readFonts, type Fonts } from "./faces";
import { boxes, edges, nodes, type Box } from "./layout";

const NAVY = "#2d3250";
const CREAM = "#fff7ec";
const LIGHT = "#ffd98a";

const t = home.hero.scene;
const DEPTH = 0.2;

/** Bosishlar soni: sahna ularga javob beradi */
export interface Pokes {
  browser: number;
  chat: number;
  net: number;
}

/** Yumaloq burchakli qalin plita. `tail` xabar pufagining dumchasi. */
function slab(box: Box, radius: number, tail = false) {
  const w = box.w / 20;
  const h = box.h / 20;
  const r = radius / 20;
  const s = new Shape();
  s.moveTo(-w / 2 + r, h / 2);
  s.lineTo(w / 2 - r, h / 2);
  s.quadraticCurveTo(w / 2, h / 2, w / 2, h / 2 - r);
  s.lineTo(w / 2, -h / 2 + r);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2 - r, -h / 2);
  s.lineTo(-w / 2 + r, -h / 2);
  if (tail) {
    s.lineTo(-w / 2 - 0.06, -h / 2 - 0.16);
    s.lineTo(-w / 2, -h / 2 + r);
  } else {
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2, -h / 2 + r);
  }
  s.lineTo(-w / 2, h / 2 - r);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2 + r, h / 2);
  const g = new ExtrudeGeometry(s, { depth: DEPTH, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 10 });
  g.translate(0, 0, -DEPTH / 2);
  return g;
}

function Slab({ box, radius, color, tail, face }: { box: Box; radius: number; color: string; tail?: boolean; face: Face }) {
  const geometry = useMemo(() => slab(box, radius, tail), [box, radius, tail]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <>
      <mesh geometry={geometry}>
        <meshLambertMaterial color={color} />
      </mesh>
      <mesh position={[0, 0, DEPTH / 2 + 0.05]}>
        <planeGeometry args={[box.w / 20, box.h / 20]} />
        <meshBasicMaterial map={face.texture} transparent toneMapped={false} />
      </mesh>
    </>
  );
}

const center = (box: Box, z = 0) => at(box.x + box.w / 2, box.y + box.h / 2, z);

const NET = { x: 29, y: 20 };
const local = (n: { x: number; y: number }) => new Vector3((n.x - NET.x) / 20, (NET.y - n.y) / 20, 0);
const wires = edges.map(({ from, to }) => {
  const a = local(from);
  const b = local(to);
  const direction = b.clone().sub(a);
  return {
    a,
    b,
    layer: from.layer,
    middle: a.clone().add(b).multiplyScalar(0.5),
    length: direction.length(),
    turn: new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()),
  };
});
const dotsAt = nodes.map((n) => ({ position: local(n), layer: n.layer }));

function Net({ clock, started }: { clock: RefObject<number>; started: RefObject<number> }) {
  const signals = useRef<Group>(null);
  const cores = useRef<Group>(null);
  useFrame(() => {
    const time = clock.current - started.current;
    signals.current?.children.forEach((child, i) => {
      const wire = wires[i]!;
      const k = (time - wire.layer * 0.65) / 0.65;
      child.visible = k > 0 && k < 1;
      if (child.visible) child.position.lerpVectors(wire.a, wire.b, k * k * (3 - 2 * k)).setZ(0.06);
    });
    cores.current?.children.forEach((child, i) => {
      const k = time - dotsAt[i]!.layer * 0.65;
      const on = k > 0 && k < 1.6 ? Math.min(1, k * 6, (1.6 - k) * 3) : 0;
      child.scale.setScalar(Math.max(0.001, on));
    });
  });
  return (
    <>
      {wires.map((wire, i) => (
        <mesh key={i} position={wire.middle} quaternion={wire.turn}>
          <cylinderGeometry args={[0.024, 0.024, wire.length, 8]} />
          <meshStandardMaterial color={NAVY} roughness={0.6} />
        </mesh>
      ))}
      {dotsAt.map((dot, i) => (
        <mesh key={i} position={dot.position}>
          <sphereGeometry args={[0.16, 24, 18]} />
          <meshStandardMaterial color={NAVY} roughness={0.35} />
        </mesh>
      ))}
      <group ref={cores}>
        {dotsAt.map((dot, i) => (
          <mesh key={i} position={[dot.position.x, dot.position.y, 0.12]}>
            <sphereGeometry args={[0.1, 18, 14]} />
            <meshBasicMaterial color={CREAM} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <group ref={signals}>
        {wires.map((_, i) => (
          <mesh key={i} visible={false}>
            <sphereGeometry args={[0.07, 14, 10]} />
            <meshBasicMaterial color={CREAM} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </>
  );
}

interface SceneProps {
  gaze: RefObject<Gaze>;
  /** Sahna vaqti (ms): SVG bilan umumiy */
  time: RefObject<number>;
  pokes: RefObject<Pokes>;
  onReady: () => void;
}

function Scene({ gaze, time, pokes, onReady }: SceneProps) {
  const clock = useRef(0);
  const root = useRef<Group>(null);
  const browser = useRef<Group>(null);
  const chat = useRef<Group>(null);
  const command = useRef<Group>(null);
  const skin = useRef<Mesh>(null);
  const signalStart = useRef(-10);
  const last = useRef({ signal: false, net: 0, browser: "", reply: "" });
  const pulse = useRef({ browser: -10, chat: -10 });
  const frames = useRef(0);
  const [fonts, setFonts] = useState<Fonts | null>(null);
  const [faces] = useState(() => ({
    editor: new Face(boxes.editor, innerWidth < 700 ? 768 : 1024),
    browser: new Face(boxes.browser, 640),
    reply: new Face(boxes.reply, 512),
    command: new Face(boxes.command, 256),
  }));

  useEffect(() => {
    let live = true;
    const names = readFonts();
    // Shrift kelmasa ham sahna ochiladi: zaxira shrift bilan chiziladi.
    loadFonts(names).then(
      () => live && setFonts(names),
      () => live && setFonts(names),
    );
    return () => {
      live = false;
      Object.values(faces).forEach((face) => face.texture.dispose());
    };
  }, [faces]);

  useFrame((_, rawDelta) => {
    if (!fonts) return;
    const delta = Math.min(rawDelta, 0.05);
    clock.current += delta;
    const now = clock.current;
    const frame = heroFrame(time.current);
    const poke = pokes.current;

    faces.editor.draw(`${frame.step}:${frame.typed}`, (ctx) => paintEditor(ctx, frame, fonts));
    const title = frame.title ? t.page.title : "";
    const text = frame.text ? t.page.text : "";
    faces.browser.draw(title + text, (ctx) => paintBrowser(ctx, title, text, fonts));
    const reply = frame.reply || poke.chat > 0 ? t.replies[poke.chat % t.replies.length]! : "";
    faces.reply.draw(reply || "...", (ctx) => paintReply(ctx, reply, fonts));
    faces.command.draw("on", (ctx) => paintCommand(ctx, t.command, fonts));

    const seen = last.current;
    const browserKey = `${title}${text}${poke.browser}`;
    if (browserKey !== seen.browser) pulse.current.browser = now;
    if (reply !== seen.reply) pulse.current.chat = now;
    if ((frame.signal && !seen.signal) || poke.net !== seen.net) signalStart.current = now;
    last.current = { signal: frame.signal, net: poke.net, browser: browserKey, reply };

    const bump = (from: number) => 1 + 0.07 * Math.sin(Math.PI * MathUtils.clamp((now - from) / 0.35, 0, 1));
    browser.current?.scale.setScalar(bump(pulse.current.browser));
    chat.current?.scale.setScalar(bump(pulse.current.chat));
    if (command.current) {
      const s = MathUtils.damp(command.current.scale.x, frame.command ? 1 : 0.001, 10, delta);
      command.current.scale.setScalar(s);
    }
    if (skin.current && "color" in skin.current.material) {
      const { color } = skin.current.material as { color: { set: (value: string) => void } };
      color.set(poke.browser % 2 ? LIGHT : CREAM);
    }
    const r = root.current;
    if (r) {
      const sway = MathUtils.smoothstep(now, 0.3, 2.5);
      r.rotation.y = MathUtils.damp(r.rotation.y, gaze.current.x * 0.32 + Math.sin(now * 0.45) * 0.13 * sway, 4, delta);
      r.rotation.x = MathUtils.damp(r.rotation.x, gaze.current.y * 0.2 + Math.cos(now * 0.38) * 0.05 * sway, 4, delta);
    }
    frames.current += 1;
    if (frames.current === 2) onReady();
  });

  const skinGeometry = useMemo(() => slab(boxes.browser, 4.5), []);

  return (
    <group ref={root}>
      <Part clock={clock} order={0} home={center(boxes.editor)} burst={[0, -0.5, 0.5]} turn={[0.5, 0.5, 0]}>
        <Slab box={boxes.editor} radius={5} color={NAVY} face={faces.editor} />
      </Part>
      <Part clock={clock} order={2} home={center(boxes.browser, 0.45)} burst={[0.8, 0.6, 0.5]} turn={[0.4, -0.9, 0.5]} float={0.05}>
        <group ref={browser}>
          <mesh ref={skin} geometry={skinGeometry}>
            <meshLambertMaterial color={CREAM} />
          </mesh>
          <mesh geometry={skinGeometry} scale={[1.045, 1.075, 0.7]} position={[0, 0, -0.06]}>
            <meshLambertMaterial color={NAVY} />
          </mesh>
          <mesh position={[0, 0, DEPTH / 2 + 0.05]}>
            <planeGeometry args={[boxes.browser.w / 20, boxes.browser.h / 20]} />
            <meshBasicMaterial map={faces.browser.texture} transparent toneMapped={false} />
          </mesh>
        </group>
      </Part>
      <Part clock={clock} order={3} home={center(boxes.reply, 0.5)} burst={[-0.9, -0.4, 0.5]} turn={[0, 0.6, -0.8]} float={0.04}>
        <group ref={chat}>
          <Slab box={boxes.reply} radius={4.5} color={CREAM} tail face={faces.reply} />
        </group>
      </Part>
      <Part clock={clock} order={4} home={center(boxes.command, 0.35)} burst={[0.9, -0.4, 0.3]} turn={[0, -0.6, 0.8]} float={0.04}>
        <group ref={command} scale={0.001}>
          <Slab box={boxes.command} radius={4} color={NAVY} face={faces.command} />
        </group>
      </Part>
      <Part clock={clock} order={1} home={at(NET.x, NET.y, 0.1)} burst={[-0.7, 0.6, 0.4]} turn={[0.6, 0.9, -1]} float={0.05}>
        <Net clock={clock} started={signalStart} />
      </Part>
    </group>
  );
}

interface Props extends SceneProps {
  active: boolean;
  onLost: () => void;
}

export default memo(function Hero3D({ active, onLost, ...scene }: Props) {
  return (
    <Canvas
      flat
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={CAMERA}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost, { once: true })}
    >
      <ambientLight intensity={2} />
      <directionalLight position={[-3, 5, 9]} intensity={1.35} />
      <Scene {...scene} />
    </Canvas>
  );
});
