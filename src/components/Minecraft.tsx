import { useEffect, useRef, useState } from "react";
import { FunctionAnimation, SkinViewer } from "skinview3d";
import { MINECRAFT, type Lang } from "../lib/profile";
import { CheckIcon, CopyIcon } from "./icons";

interface MinecraftProps {
  lang: Lang;
  onCopy: (value: string, label: string) => void;
}

export function Minecraft({ lang, onCopy }: MinecraftProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copiedIgn, setCopiedIgn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);

    const viewer = new SkinViewer({
      canvas,
      width: 196,
      height: 268,
      pixelRatio: dpr,
      fov: 38,
      zoom: 0.88,
      skin: "./skin.png",
      cape: "./cape.png",
    });

    viewer.renderer.toneMappingExposure = 1.05;

    viewer.globalLight.intensity = 1.35;
    viewer.cameraLight.intensity = 0.4;

    const keyLight = viewer.cameraLight.clone();
    keyLight.color.set(0xfff6ea);
    keyLight.intensity = 0.9;
    keyLight.position.set(18, 26, 24);
    viewer.scene.add(keyLight);

    const rimLight = viewer.cameraLight.clone();
    rimLight.color.set(0xc9d2e3);
    rimLight.intensity = 0.8;
    rimLight.position.set(-22, 12, -24);
    viewer.scene.add(rimLight);

    viewer.playerWrapper.rotation.y = 0.35;

    viewer.animation = new FunctionAnimation((player, progress) => {
      const t = progress * 1.45;
      player.skin.leftArm.rotation.x = Math.sin(t) * 0.055;
      player.skin.rightArm.rotation.x = -Math.sin(t) * 0.055;
      player.skin.leftArm.rotation.z = Math.cos(t * 0.7) * 0.025 + 0.04;
      player.skin.rightArm.rotation.z = -(Math.cos(t * 0.7) * 0.025 + 0.04);
      player.skin.head.rotation.y = Math.sin(t * 0.55) * 0.1;
      player.skin.head.rotation.x = Math.sin(t * 0.4) * 0.035;
      player.cape.rotation.x = Math.sin(t * 0.85) * 0.045 + 0.16;
    });

    viewer.controls.enableRotate = true;
    viewer.controls.enableZoom = false;
    viewer.controls.enablePan = false;
    viewer.controls.enableDamping = true;
    viewer.controls.dampingFactor = 0.06;
    viewer.controls.rotateSpeed = 0.75;
    viewer.controls.minPolarAngle = Math.PI * 0.32;
    viewer.controls.maxPolarAngle = Math.PI * 0.62;
    viewer.controls.autoRotate = true;
    viewer.controls.autoRotateSpeed = 0.7;

    let rafId = 0;
    const tickControls = () => {
      viewer.controls.update();
      rafId = window.requestAnimationFrame(tickControls);
    };
    rafId = window.requestAnimationFrame(tickControls);

    return () => {
      window.cancelAnimationFrame(rafId);
      viewer.scene.remove(keyLight, rimLight);
      viewer.dispose();
    };
  }, []);

  const handleCopyIgn = () => {
    onCopy(MINECRAFT.ign, `Minecraft: ${MINECRAFT.ign}`);
    setCopiedIgn(true);
    window.setTimeout(() => setCopiedIgn(false), 1800);
  };

  return (
    <section
      aria-labelledby="mc-heading"
      className="section-enter space-y-4"
      style={{ "--enter-delay": "140ms" } as React.CSSProperties}
    >
      <h2
        id="mc-heading"
        className="text-xs font-medium text-[var(--text-muted)]"
      >
        Minecraft
      </h2>

      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-7">
        <div className="relative flex shrink-0 flex-col items-center">
          <canvas
            ref={canvasRef}
            className="block cursor-grab active:cursor-grabbing"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto -mt-5 h-3.5 w-24 rounded-full bg-black/65 blur-md"
          />
        </div>

        <div className="w-full min-w-0 flex-1 space-y-5">
          <div>
            <button
              type="button"
              onClick={handleCopyIgn}
              className="group inline-flex cursor-pointer items-center gap-2 text-left"
              title={lang === "ru" ? "Скопировать ник" : "Copy nickname"}
            >
              <span className="text-xl font-semibold text-[var(--text)] transition-colors duration-150 group-hover:text-white">
                {MINECRAFT.ign}
              </span>
              {copiedIgn ? (
                <CheckIcon className="size-3.5 text-[var(--gold)]" />
              ) : (
                <CopyIcon className="size-3.5 text-[var(--text-muted)] transition-colors duration-150 group-hover:text-[var(--text)]" />
              )}
            </button>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {MINECRAFT.edition}
            </p>
          </div>

          <div>
            <p className="mb-2.5 text-xs text-[var(--text-muted)]">
              {lang === "ru" ? "PvP тиры" : "PvP Tiers"}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {MINECRAFT.tiers.map((item) => (
                <div
                  key={item.mode}
                  className="iron-surface iron-surface-hover group flex items-center gap-2.5 px-3 py-2.5"
                >
                  <img
                    src={item.icon}
                    alt={item.mode}
                    width={28}
                    height={28}
                    className="size-7 shrink-0 select-none object-contain transition-transform duration-200 ease-out group-hover:scale-110"
                    loading="eager"
                  />
                  <div className="min-w-0 leading-tight">
                    <span className="block text-[11px] text-[var(--text-muted)]">
                      {item.mode}
                    </span>
                    <span
                      className={`mt-0.5 block text-sm font-semibold ${
                        item.highlight ? "text-[var(--gold)]" : "text-[var(--text)]"
                      }`}
                    >
                      {item.tier}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
