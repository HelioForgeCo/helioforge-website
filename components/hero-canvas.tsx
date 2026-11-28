"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

type CardSpec = {
  kicker: string;
  title: string;
  detail: string;
  tone: "green" | "yellow" | "charcoal" | "swatch";
};

const cardSpecs: CardSpec[] = [
  { kicker: "Order #1042", title: "Delivered", detail: "Rs 4,850 · Lahore", tone: "green" },
  {
    kicker: "Bank transfer",
    title: "Proof received",
    detail: "Screenshot via WhatsApp",
    tone: "yellow",
  },
  { kicker: "New arrival", title: "Lawn kurta", detail: "Rs 3,200 · 12 in stock", tone: "swatch" },
  { kicker: "Cash on delivery", title: "Rs 12,400", detail: "Collected today", tone: "charcoal" },
  { kicker: "Storefront", title: "English + اردو", detail: "Right-to-left ready", tone: "yellow" },
  {
    kicker: "Supplier import",
    title: "48 products",
    detail: "Synced to your store",
    tone: "green",
  },
];

const CARD_W = 512;
const CARD_H = 312;
const ORBIT = 3.05;

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCard(spec: CardSpec, fontFamily: string) {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  roundedRect(ctx, 6, 6, CARD_W - 12, CARD_H - 12, 40);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#E3E0D8";
  ctx.stroke();

  const badge = {
    green: "#1E7F5C",
    yellow: "#F4CE38",
    charcoal: "#22211C",
    swatch: "#C45C28",
  }[spec.tone];

  if (spec.tone === "swatch") {
    const gradient = ctx.createLinearGradient(40, 40, 150, 150);
    gradient.addColorStop(0, "#F4CE38");
    gradient.addColorStop(1, "#C45C28");
    roundedRect(ctx, 40, 44, 104, 104, 24);
    ctx.fillStyle = gradient;
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(92, 96, 44, 0, Math.PI * 2);
    ctx.fillStyle = badge;
    ctx.fill();
    ctx.strokeStyle = spec.tone === "yellow" ? "#22211C" : "#FFFFFF";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(72, 97);
    ctx.lineTo(87, 112);
    ctx.lineTo(114, 81);
    ctx.stroke();
  }

  ctx.fillStyle = "#64625A";
  ctx.font = `600 30px ${fontFamily}`;
  ctx.fillText(spec.kicker, 172, 84);
  ctx.fillStyle = "#22211C";
  ctx.font = `750 44px ${fontFamily}`;
  ctx.fillText(spec.title, 172, 136);

  ctx.fillStyle = "#F6F5F1";
  roundedRect(ctx, 40, 196, CARD_W - 80, 72, 20);
  ctx.fill();
  ctx.fillStyle = "#22211C";
  ctx.font = `600 30px ${fontFamily}`;
  ctx.fillText(spec.detail, 66, 243);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function glowTexture(inner: string, outer: string) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(0.35, outer);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function hexagonGeometry() {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    // Point-up hexagon, matching the mark.
    const angle = Math.PI / 2 + (i * Math.PI) / 3;
    const x = Math.cos(angle) * 1.05;
    const y = Math.sin(angle) * 1.05;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 4,
  });
  geometry.center();
  return geometry;
}

function Core() {
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Sprite>(null);
  const aura = useRef<THREE.Sprite>(null);
  const geometry = useMemo(hexagonGeometry, []);
  const haloTexture = useMemo(
    () => glowTexture("rgba(255,236,150,1)", "rgba(244,206,56,0.55)"),
    [],
  );
  const auraTexture = useMemo(
    () => glowTexture("rgba(244,206,56,0.5)", "rgba(232,163,23,0.16)"),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      haloTexture.dispose();
      auraTexture.dispose();
    },
    [geometry, haloTexture, auraTexture],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (core.current) {
      core.current.rotation.y = Math.sin(t * 0.6) * 0.5;
      core.current.rotation.x = Math.cos(t * 0.45) * 0.18;
    }
    const pulse = 1 + Math.sin(t * 1.6) * 0.05;
    halo.current?.scale.setScalar(4.2 * pulse);
    aura.current?.scale.setScalar(9.5 * (2 - pulse));
  });

  return (
    <group>
      <sprite ref={aura} scale={9.5}>
        <spriteMaterial
          map={auraTexture}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
        />
      </sprite>
      <sprite ref={halo} scale={4.2}>
        <spriteMaterial
          map={haloTexture}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          transparent
          opacity={0.85}
        />
      </sprite>
      <mesh ref={core} geometry={geometry}>
        <meshStandardMaterial
          color="#F4CE38"
          emissive="#E8A317"
          emissiveIntensity={0.55}
          metalness={0.45}
          roughness={0.28}
        />
      </mesh>
    </group>
  );
}

function Rays() {
  const group = useRef<THREE.Group>(null);
  const rays = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) group.current.rotation.z = -t * 0.12;
    rays.current.forEach((ray, i) => {
      if (!ray) return;
      const angle = (i * Math.PI) / 4;
      const radius = 2.05 + Math.sin(t * 1.4 + i * 0.8) * 0.12;
      ray.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: 8 }, (_, i) => {
        const angle = (i * Math.PI) / 4;
        return (
          <mesh
            key={i}
            ref={(mesh) => {
              rays.current[i] = mesh;
            }}
            position={[Math.cos(angle) * 2.05, Math.sin(angle) * 2.05, 0]}
            rotation={[0, 0, angle - Math.PI / 2]}
          >
            <capsuleGeometry args={[0.16, 0.6, 6, 16]} />
            <meshStandardMaterial
              color="#F3EEE4"
              emissive="#F4CE38"
              emissiveIntensity={0.18}
              roughness={0.4}
              metalness={0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Rings() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.z = clock.getElapsedTime() * 0.05;
  });
  return (
    <group ref={group} rotation={[1.2, 0.15, 0]}>
      <mesh>
        <torusGeometry args={[3.35, 0.012, 8, 160]} />
        <meshBasicMaterial color="#F4CE38" transparent opacity={0.4} depthWrite={false} />
      </mesh>
      <mesh rotation={[0.18, -0.1, 0]}>
        <torusGeometry args={[4.3, 0.008, 8, 180]} />
        <meshBasicMaterial color="#F3EEE4" transparent opacity={0.16} depthWrite={false} />
      </mesh>
    </group>
  );
}

function OrbitCards({ count, fontFamily }: { count: number; fontFamily: string }) {
  const cards = useRef<(THREE.Mesh | null)[]>([]);
  const textures = useMemo(
    () => cardSpecs.slice(0, count).map((spec) => drawCard(spec, fontFamily)),
    [count, fontFamily],
  );
  const tilt = useMemo(() => new THREE.Euler(1.2, 0.15, 0), []);
  const scratch = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => () => textures.forEach((texture) => texture.dispose()), [textures]);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    cards.current.forEach((card, i) => {
      if (!card) return;
      const angle = t * 0.16 + (i / textures.length) * Math.PI * 2;
      scratch.set(Math.cos(angle) * ORBIT, Math.sin(angle) * ORBIT, 0).applyEuler(tilt);
      card.position.copy(scratch);
      card.position.y += Math.sin(t * 1.1 + i) * 0.08;
      card.quaternion.copy(camera.quaternion);
      // Cards behind the sun shrink and dim so the orbit reads in depth.
      const depth = THREE.MathUtils.clamp((scratch.z + ORBIT) / (ORBIT * 2), 0, 1);
      card.scale.setScalar(0.72 + depth * 0.36);
      const material = card.material as THREE.MeshBasicMaterial;
      material.opacity = 0.45 + depth * 0.55;
    });
  });

  return (
    <>
      {textures.map((texture, i) => (
        <mesh
          key={i}
          renderOrder={10}
          ref={(mesh) => {
            cards.current[i] = mesh;
          }}
        >
          <planeGeometry args={[1.75, (1.75 * CARD_H) / CARD_W]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}

function Embers({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const radius = 1.8 + Math.random() * 3.6;
      const angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.6 - 1;
      speeds[i] = 0.12 + Math.random() * 0.3;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((_, delta) => {
    const geometry = points.current?.geometry;
    if (!geometry) return;
    const attribute = geometry.getAttribute("position") as THREE.BufferAttribute;
    const array = attribute.array as Float32Array;
    const step = Math.min(delta, 0.05);
    for (let i = 0; i < count; i++) {
      array[i * 3 + 1] += speeds[i] * step;
      if (array[i * 3 + 1] > 3.5) array[i * 3 + 1] = -3.5;
    }
    attribute.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#F4CE38"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function Rig({ compact, children }: { compact: boolean; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, compact ? 12.4 : 11.6);
    camera.lookAt(0, 0, 0);
  }, [camera, compact]);

  useFrame(({ pointer }, delta) => {
    if (!group.current) return;
    const ease = 1 - Math.exp(-delta * 3);
    group.current.rotation.y += (pointer.x * 0.22 - group.current.rotation.y) * ease;
    group.current.rotation.x += (-pointer.y * 0.14 - group.current.rotation.x) * ease;
  });

  return <group ref={group}>{children}</group>;
}

export default function HeroCanvas({ onReady }: { onReady: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(true);
  const [fontFamily, setFontFamily] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setFontFamily(getComputedStyle(document.body).fontFamily || "sans-serif");
    });
    return () => {
      cancelled = true;
      query.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let onScreen = true;
    const sync = () => setRunning(onScreen && document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={host} className="hero-canvas">
      {fontFamily ? (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={running ? "always" : "never"}
          gl={{ antialias: true, alpha: true, powerPreference: "default" }}
          camera={{ fov: 40, near: 0.1, far: 50, position: [0, 0, 10] }}
          onCreated={() => requestAnimationFrame(onReady)}
          aria-hidden="true"
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[4, 5, 6]} intensity={1.6} color="#FFF4D6" />
          <pointLight position={[0, 0, 2.2]} intensity={14} distance={9} color="#F4CE38" />
          <Rig compact={compact}>
            <Embers count={compact ? 90 : 170} />
            <Rings />
            <Rays />
            <Core />
            <OrbitCards count={compact ? 4 : 6} fontFamily={fontFamily} />
          </Rig>
        </Canvas>
      ) : null}
    </div>
  );
}
