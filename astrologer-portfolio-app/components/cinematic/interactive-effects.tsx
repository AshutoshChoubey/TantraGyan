"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useFinePointer, useReducedMotionPref } from "./fx";

interface Ripple {
  id: number;
  x: number;
  y: number;
  color: string;
}

/**
 * Global click & mobile touch ripple effect matching me.worldgyan.com/ashutosh-kumar-choubey.
 */
export function ClickRippleManager() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const idRef = useRef(0);

  const onPointerDown = useCallback((e: PointerEvent) => {
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (typeof clientX !== "number" || typeof clientY !== "number") return;

    const newId = ++idRef.current;
    const colors = [
      "radial-gradient(circle, rgba(52, 211, 153, 0.6) 0%, rgba(16, 185, 129, 0.35) 45%, transparent 70%)",
      "radial-gradient(circle, rgba(255, 42, 42, 0.6) 0%, rgba(229, 19, 43, 0.35) 45%, transparent 70%)",
      "radial-gradient(circle, rgba(255, 176, 32, 0.6) 0%, rgba(245, 158, 11, 0.35) 45%, transparent 70%)",
    ];
    const color = colors[newId % colors.length];

    setRipples((prev) => [...prev.slice(-8), { id: newId, x: clientX, y: clientY, color }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newId));
    }, 650);
  }, []);

  useEffect(() => {
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [onPointerDown]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {ripples.map((r) => (
        <span
          key={r.id}
          className="click-ripple"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: "140px",
            height: "140px",
            background: r.color,
            boxShadow: "0 0 24px rgba(255, 255, 255, 0.3)",
          }}
        />
      ))}
    </div>
  );
}

const LABELS: Record<string, string> = {
  view: "VIEW",
  play: "▶",
  link: "↗",
  drag: "↔",
  close: "✕",
};

interface Shockwave {
  id: number;
  x: number;
  y: number;
}

/**
 * Dual-layer kinetic cursor follower with zero-lag center dot, trailing spring ring,
 * contextual badges, and expanding click shockwaves.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const enabled = fine && !reduced;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<string | null>(null);
  const [hoverLink, setHoverLink] = useState(false);
  const [visible, setVisible] = useState(false);
  const [shockwaves, setShockwaves] = useState<Shockwave[]>([]);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let velX = 0;
    let velY = 0;
    let rafId = 0;
    let lastMode: string | null = null;
    let lastHover = false;
    let isDown = false;
    let swId = 0;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest?.("[data-cursor]") as HTMLElement | null;
      const nextMode = tagged?.dataset.cursor ?? null;
      const nextHover = !tagged && Boolean(target?.closest?.("a, button, [role='button']"));
      if (nextMode !== lastMode) {
        lastMode = nextMode;
        setMode(nextMode);
      }
      if (nextHover !== lastHover) {
        lastHover = nextHover;
        setHoverLink(nextHover);
      }
    };

    const onPointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      isDown = true;
      const id = ++swId;
      setShockwaves((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setShockwaves((prev) => prev.filter((s) => s.id !== id));
      }, 700);
    };

    const onPointerUp = () => {
      isDown = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    const loop = () => {
      if (ringX === -100 && mouseX !== -100) {
        ringX = mouseX;
        ringY = mouseY;
      }
      velX = (mouseX - ringX) * 0.18;
      velY = (mouseY - ringY) * 0.18;
      ringX += velX;
      ringY += velY;
      const speed = Math.sqrt(velX * velX + velY * velY);
      const angle = Math.atan2(velY, velX);
      const stretch = Math.min(1.4, 1 + speed * 0.012);
      const squash = Math.max(0.75, 1 - speed * 0.008);
      const pressScale = isDown ? 0.85 : 1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${stretch * pressScale}, ${squash * pressScale})`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const label = mode ? LABELS[mode] : null;
  const isInteractive = Boolean(label || hoverLink);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full will-change-transform"
        style={{
          width: isInteractive ? "8px" : "6px",
          height: isInteractive ? "8px" : "6px",
          backgroundColor: "#ff3d5a",
          boxShadow: "0 0 10px #ff3d5a, 0 0 18px rgba(255, 61, 90, 0.8)",
          opacity: visible ? 1 : 0,
          transition: "width 0.2s ease, height 0.2s ease, opacity 0.25s ease",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full will-change-transform"
        style={{
          width: label ? (mode === "view" ? "64px" : "52px") : hoverLink ? "44px" : "38px",
          height: label ? (mode === "view" ? "64px" : "52px") : hoverLink ? "44px" : "38px",
          opacity: visible ? 1 : 0,
          border: label
            ? "1.5px solid rgba(255, 61, 90, 0.9)"
            : hoverLink
              ? "1.5px solid rgba(255, 255, 255, 0.7)"
              : "1.5px solid rgba(255, 61, 90, 0.45)",
          backgroundColor: label
            ? "rgba(229, 19, 43, 0.22)"
            : hoverLink
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(255, 61, 90, 0.04)",
          boxShadow: label
            ? "0 0 24px rgba(229, 19, 43, 0.5)"
            : hoverLink
              ? "0 0 14px rgba(255, 255, 255, 0.25)"
              : "0 0 14px rgba(255, 61, 90, 0.25)",
          backdropFilter: "blur(1px)",
          WebkitBackdropFilter: "blur(1px)",
          transition:
            "width 0.22s cubic-bezier(0.16, 1, 0.3, 1), height 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s, background-color 0.2s, box-shadow 0.2s, opacity 0.25s ease",
        }}
      >
        {label && (
          <span className="select-none font-sans text-[10.5px] font-bold tracking-[0.16em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            {label}
          </span>
        )}
      </div>
      <div className="pointer-events-none fixed inset-0 z-[9997] overflow-hidden" aria-hidden="true">
        {shockwaves.map((s) => (
          <span
            key={s.id}
            className="animate-ping absolute rounded-full border-2 border-[#ff3d5a] opacity-70"
            style={{
              left: `${s.x - 36}px`,
              top: `${s.y - 36}px`,
              width: "72px",
              height: "72px",
              boxShadow: "0 0 20px rgba(255, 61, 90, 0.6)",
            }}
          />
        ))}
      </div>
    </>
  );
}
