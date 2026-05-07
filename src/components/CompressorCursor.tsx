import { useEffect, useMemo, useRef, useState } from "react";

type Point = { x: number; y: number };

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function normalizeAngleDeg(deg: number) {
  // normalize to [-180, 180] for smooth interpolation
  let a = ((deg + 180) % 360) - 180;
  if (a < -180) a += 360;
  return a;
}

function isInteractiveElement(el: Element | null) {
  if (!el) return false;
  const interactiveSelector =
    'a,button,[role="button"],input,select,textarea,summary,[data-cursor="interactive"]';
  return Boolean(el.closest(interactiveSelector));
}

function isTextLikeElement(el: Element | null) {
  if (!el) return false;
  const textSelector = 'input,textarea,select,[contenteditable=""],[contenteditable="true"]';
  return Boolean(el.closest(textSelector));
}

export default function CompressorCursor() {
  const enabledByEnv = useMemo(() => {
    if (typeof window === "undefined") return false;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    if (prefersReduced) return false;

    // Desktop-ish: "fine" pointer and hover capability
    const finePointer = window.matchMedia?.("(pointer: fine)")?.matches ?? false;
    const canHover = window.matchMedia?.("(hover: hover)")?.matches ?? false;
    if (!finePointer || !canHover) return false;

    const hasTouch = (navigator.maxTouchPoints ?? 0) > 0;
    if (hasTouch) return false;

    return true;
  }, []);

  const rafRef = useRef<number | null>(null);
  const targetRef = useRef<Point>({ x: -100, y: -100 });
  const currentRef = useRef<Point>({ x: -100, y: -100 });
  const prevTargetRef = useRef<Point>({ x: -100, y: -100 });
  const angleRef = useRef<number>(0);

  const [mounted, setMounted] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isText, setIsText] = useState(false);

  useEffect(() => {
    if (!enabledByEnv) return;

    setMounted(true);
    document.body.classList.add("ff-custom-cursor-enabled");

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      setIsInteractive(isInteractiveElement(el));
      setIsText(isTextLikeElement(el));
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true, capture: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });

    const tick = () => {
      const t = 0.18; // smoothing
      const { x: tx, y: ty } = targetRef.current;
      const { x: cx, y: cy } = currentRef.current;

      const nx = lerp(cx, tx, t);
      const ny = lerp(cy, ty, t);
      currentRef.current = { x: nx, y: ny };

      const { x: ptx, y: pty } = prevTargetRef.current;
      const dx = tx - ptx;
      const dy = ty - pty;
      prevTargetRef.current = { x: tx, y: ty };

      // Only update direction when there is movement to avoid random angle jitter.
      if (Math.abs(dx) + Math.abs(dy) > 0.5) {
        const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const currentAngle = angleRef.current;
        const delta = normalizeAngleDeg(rawDeg - currentAngle);
        angleRef.current = currentAngle + clamp(delta, -25, 25); // keep it snappy but not jumpy
      }

      const cursorEl = document.documentElement.style;
      cursorEl.setProperty("--ff-cursor-x", `${nx}px`);
      cursorEl.setProperty("--ff-cursor-y", `${ny}px`);
      cursorEl.setProperty("--ff-cursor-rot", `${angleRef.current}deg`);

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove("ff-custom-cursor-enabled");
      setMounted(false);

      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver, true);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [enabledByEnv]);

  // Don’t override text-caret contexts; let native cursor show for inputs/selection.
  if (!mounted || isText) return null;

  return (
    <div
      className={[
        "ff-compressor-cursor",
        isInteractive ? "is-interactive" : "",
        isPressed ? "is-pressed" : "",
      ].join(" ")}
      aria-hidden="true"
    >
      <svg
        className="ff-compressor-cursor__svg"
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
      >
        {/* outer ring */}
        <circle cx="22" cy="22" r="15.5" className="ff-compressor-cursor__ring" />

        {/* ticks */}
        <g className="ff-compressor-cursor__ticks">
          <path d="M22 4.8v3.2" />
          <path d="M22 36v3.2" />
          <path d="M4.8 22h3.2" />
          <path d="M36 22h3.2" />
          <path d="M10.2 10.2l2.2 2.2" />
          <path d="M33.6 33.6l2.2 2.2" />
          <path d="M33.6 10.2l2.2 2.2" />
          <path d="M10.2 33.6l2.2 2.2" />
        </g>

        {/* needle */}
        <g className="ff-compressor-cursor__needle">
          <path d="M22 22 L35 22" />
          <circle cx="22" cy="22" r="2.3" className="ff-compressor-cursor__hub" />
        </g>
      </svg>
    </div>
  );
}


