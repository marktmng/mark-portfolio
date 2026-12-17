"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { playTechTick } from "@/lib/techSound";

const RIB_COUNT = 18; // Virtual ribs around full 360deg cylinder (front half visible)
const VIEW_W = 64;
const VIEW_H = 300;
const CENTER_X = VIEW_W / 2;
const CENTER_Y = VIEW_H / 2;
const RADIUS_Y = 128;
const MAX_RIB_HALF_W = 19;

const WheelScroller = () => {
  const pathname = usePathname();

  const containerRef = useRef(null);
  const ribRefs = useRef([]);
  const progressDotRef = useRef(null);
  const pctTextRef = useRef(null);

  const [isScrollable, setIsScrollable] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Mutable animation state (zero React re-renders during scroll/drag)
  const animRef = useRef({
    angle: 0,
    targetAngle: 0,
    progress: 0,
    rafId: null,
    idleTimer: null,
    lastTickStep: 0,
    lastScrollY: 0,
    dragActive: false,
    dragPointerId: null,
    dragStartY: 0,
    dragLastY: 0,
    dragMoved: false,
    dragVelocity: 0,
    reducedMotion: false,
  });

  const wakeWheel = useCallback(() => {
    setIsActive(true);
    const state = animRef.current;
    if (state.idleTimer) clearTimeout(state.idleTimer);
    state.idleTimer = setTimeout(() => {
      if (!state.dragActive) {
        setIsActive(false);
      }
    }, 1500);
  }, []);

  // Paint all 3D-projected cylinder ribs + progress bead via direct DOM writes (60-120fps)
  const paintWheel = useCallback((angle, progress) => {
    const step = (Math.PI * 2) / RIB_COUNT;

    for (let i = 0; i < RIB_COUNT; i++) {
      const el = ribRefs.current[i];
      if (!el) continue;

      // Normalize angle into [-PI, PI]
      let theta = (i * step + angle) % (Math.PI * 2);
      if (theta > Math.PI) theta -= Math.PI * 2;
      if (theta < -Math.PI) theta += Math.PI * 2;

      const depth = Math.cos(theta); // > 0 on front hemisphere

      if (depth <= 0.04) {
        el.setAttribute("opacity", "0");
        continue;
      }

      const y = CENTER_Y + RADIUS_Y * Math.sin(theta);
      // Curved barrel width tapers smoothly toward top & bottom poles
      const halfW = MAX_RIB_HALF_W * Math.pow(depth, 0.72);
      const rx = Math.max(2, halfW);
      const ry = 0.32 + depth * 0.62;
      // Smooth, airy pole fade-out
      const opacity = Math.pow(depth, 1.75) * 0.85;

      el.setAttribute("cy", y.toFixed(2));
      el.setAttribute("rx", rx.toFixed(2));
      el.setAttribute("ry", ry.toFixed(2));
      el.setAttribute("opacity", opacity.toFixed(3));
    }

    if (progressDotRef.current) {
      const clamped = Math.max(0, Math.min(1, progress));
      const dotY = 30 + clamped * (VIEW_H - 60);
      progressDotRef.current.setAttribute("cy", dotY.toFixed(2));
    }

    if (pctTextRef.current) {
      const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100);
      pctTextRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
    }
  }, []);

  const startLoop = useCallback(() => {
    const state = animRef.current;
    if (state.rafId !== null) return;

    const tick = () => {
      const diff = state.targetAngle - state.angle;
      const lerp = state.reducedMotion ? 1 : 0.22;
      state.angle += diff * lerp;

      // Apply subtle inertia after finger/mouse drag release
      if (!state.dragActive && Math.abs(state.dragVelocity) > 0.35) {
        window.scrollBy(0, state.dragVelocity);
        state.dragVelocity *= 0.9;
      } else if (!state.dragActive) {
        state.dragVelocity = 0;
      }

      paintWheel(state.angle, state.progress);

      if (
        Math.abs(diff) > 0.0008 ||
        Math.abs(state.dragVelocity) > 0.35 ||
        state.dragActive
      ) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        state.angle = state.targetAngle;
        paintWheel(state.angle, state.progress);
        state.rafId = null;
      }
    };

    state.rafId = requestAnimationFrame(tick);
  }, [paintWheel]);

  // Recalculate scrollability on route change & document resize
  useEffect(() => {
    if (typeof window === "undefined") return;

    const state = animRef.current;
    state.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const syncMetrics = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const canScroll = maxScroll > 60;
      setIsScrollable(canScroll);

      if (canScroll) {
        const y = window.scrollY;
        state.progress = y / maxScroll;
        state.targetAngle = y * 0.0085;
        state.lastScrollY = y;
        startLoop();
      }
    };

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 60) return;

      const y = window.scrollY;
      state.progress = y / maxScroll;
      state.targetAngle = y * 0.0085;
      state.lastScrollY = y;
      wakeWheel();
      startLoop();
    };

    syncMetrics();
    // Re-check after dynamic content/images settle
    const settleTimer = setTimeout(syncMetrics, 450);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncMetrics, { passive: true });

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncMetrics);
      resizeObserver.observe(document.body);
    }

    return () => {
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncMetrics);
      if (resizeObserver) resizeObserver.disconnect();
      if (state.rafId !== null) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      if (state.idleTimer) clearTimeout(state.idleTimer);
    };
  }, [pathname, startLoop, wakeWheel]);

  // Non-passive mouse wheel listener ONLY while cursor is over the WheelScroller
  useEffect(() => {
    const node = containerRef.current;
    if (!node || !isScrollable) return;

    const handleWheel = (e) => {
      e.preventDefault();
      const state = animRef.current;

      // Boost tactile scroll slightly when spinning directly on the wheel
      const delta = e.deltaY * 1.35;
      window.scrollBy({ top: delta, behavior: "auto" });

      // Subtle mechanical detent tick every ~60px of rotation
      const step = Math.floor(window.scrollY / 65);
      if (step !== state.lastTickStep) {
        state.lastTickStep = step;
        playTechTick(0.008);
      }

      wakeWheel();
      startLoop();
    };

    node.addEventListener("wheel", handleWheel, { passive: false });
    return () => node.removeEventListener("wheel", handleWheel);
  }, [isScrollable, startLoop, wakeWheel]);

  // Pointer (Mouse + Touch/Finger) drag & tap handlers
  const handlePointerDown = (e) => {
    const state = animRef.current;
    state.dragActive = true;
    state.dragPointerId = e.pointerId;
    state.dragStartY = e.clientY;
    state.dragLastY = e.clientY;
    state.dragMoved = false;
    state.dragVelocity = 0;

    setIsDragging(true);
    wakeWheel();
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const state = animRef.current;
    if (!state.dragActive || state.dragPointerId !== e.pointerId) return;

    const dy = e.clientY - state.dragLastY;
    state.dragLastY = e.clientY;

    if (Math.abs(e.clientY - state.dragStartY) > 5) {
      state.dragMoved = true;
    }

    if (state.dragMoved && Math.abs(dy) > 0) {
      // Scale drag proportionally to document length so one comfortable sweep covers lots of ground
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const sensitivity = Math.min(6.5, Math.max(2.2, maxScroll / 900));
      const scrollDelta = dy * sensitivity;

      window.scrollBy(0, scrollDelta);
      state.dragVelocity = scrollDelta * 0.85;

      const step = Math.floor(window.scrollY / 75);
      if (step !== state.lastTickStep) {
        state.lastTickStep = step;
        playTechTick(0.008);
      }

      wakeWheel();
      startLoop();
    }
  };

  const handlePointerUpOrCancel = (e) => {
    const state = animRef.current;
    if (!state.dragActive || state.dragPointerId !== e.pointerId) return;

    const wasClick = !state.dragMoved;
    state.dragActive = false;
    state.dragPointerId = null;
    setIsDragging(false);

    if (wasClick) {
      // Quick tap/click: upper half scrolls up, lower half scrolls down
      const rect = e.currentTarget.getBoundingClientRect();
      const relY = (e.clientY - rect.top) / rect.height;
      const jump = Math.round(window.innerHeight * 0.72);
      const direction = relY < 0.5 ? -1 : 1;

      window.scrollBy({
        top: direction * jump,
        behavior: state.reducedMotion ? "auto" : "smooth",
      });
      playTechTick(0.012);
    }

    wakeWheel();
    startLoop();
  };

  if (!isScrollable) return null;

  const isHighlighted = isActive || isHovering || isDragging;

  return (
    <aside
      aria-label="Interactive rotary page scroller"
      className={`fixed right-1 sm:right-2.5 lg:right-4 xl:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center select-none transition-opacity duration-500 ease-out ${
        isHovering || isDragging
          ? "opacity-95"
          : isActive
            ? "opacity-75"
            : "opacity-20 sm:opacity-25 hover:opacity-95"
      }`}
    >
      {/* Interactive Rotary Drum Surface */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label="Scroll wheel dial — scroll, drag, or tap top/bottom to navigate"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        onMouseEnter={() => {
          setIsHovering(true);
          wakeWheel();
        }}
        onMouseLeave={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "PageDown") {
            e.preventDefault();
            window.scrollBy({ top: 320, behavior: "smooth" });
          } else if (e.key === "ArrowUp" || e.key === "PageUp") {
            e.preventDefault();
            window.scrollBy({ top: -320, behavior: "smooth" });
          } else if (e.key === "Home") {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else if (e.key === "End") {
            e.preventDefault();
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            });
          }
        }}
        style={{ touchAction: "none" }}
        className={`relative w-8 h-36 sm:w-11 sm:h-52 lg:w-16 lg:h-80 xl:w-[70px] xl:h-[360px] flex items-center justify-center transition-transform duration-300 outline-none focus:outline-none ${
          isDragging
            ? "cursor-grabbing scale-[1.03]"
            : "cursor-grab hover:scale-[1.02]"
        }`}
      >
        {/* Whisper-soft radial glow only when hovering/dragging */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-2 top-1/2 -translate-y-1/2 h-28 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${
            isHovering || isDragging ? "opacity-20" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle, rgba(250,199,15,0.45) 0%, rgba(181,137,45,0.12) 55%, transparent 100%)",
          }}
        />

        {/* Pure SVG Hairline 3D-Perspective Rotary Wheel */}
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible pointer-events-none"
        >
          <defs>
            {/* Vertical pole-to-pole fading gold gradient for rails & spine */}
            <linearGradient id="wheelRailFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B5892D" stopOpacity="0" />
              <stop offset="18%" stopColor="#B5892D" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#fac70f" stopOpacity="0.85" />
              <stop offset="82%" stopColor="#B5892D" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#B5892D" stopOpacity="0" />
            </linearGradient>

            {/* Horizontal metallic sheen for each thin rotating rib */}
            <linearGradient id="wheelRibSheen" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B5892D" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#fac70f" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#B5892D" stopOpacity="0.1" />
            </linearGradient>

            {/* Vertical mask so top and bottom dissolve seamlessly */}
            <linearGradient id="wheelPoleMaskGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="black" />
              <stop offset="20%" stopColor="white" />
              <stop offset="80%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>
            <mask id="wheelPoleMask">
              <rect
                x="0"
                y="0"
                width={VIEW_W}
                height={VIEW_H}
                fill="url(#wheelPoleMaskGrad)"
              />
            </mask>
          </defs>

          {/* Hairline Curved Left & Right Outer Barrel Rails */}
          <path
            d="M24 22 C8 85, 8 215, 24 278"
            stroke="url(#wheelRailFade)"
            strokeWidth="0.85"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <path
            d="M40 22 C56 85, 56 215, 40 278"
            stroke="url(#wheelRailFade)"
            strokeWidth="0.85"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />

          {/* Gossamer Central Axis Spine */}
          <line
            x1={CENTER_X}
            y1="18"
            x2={CENTER_X}
            y2={VIEW_H - 18}
            stroke="url(#wheelRailFade)"
            strokeWidth="0.65"
            vectorEffect="non-scaling-stroke"
            strokeOpacity="0.55"
          />

          {/* Dynamic 3D-Projected Thin Rotating Treads / Ribs */}
          <g mask="url(#wheelPoleMask)">
            {Array.from({ length: RIB_COUNT }).map((_, i) => (
              <ellipse
                key={i}
                ref={(el) => {
                  ribRefs.current[i] = el;
                }}
                cx={CENTER_X}
                cy={CENTER_Y}
                rx={MAX_RIB_HALF_W}
                ry={0.8}
                fill="url(#wheelRibSheen)"
                opacity="0"
              />
            ))}
          </g>

          {/* Dainty Scroll-Progress Indicator Bead */}
          <circle
            ref={progressDotRef}
            cx={CENTER_X}
            cy={30}
            r={isHovering || isDragging ? "2.2" : "1.6"}
            fill="#fff7d6"
            stroke="#fac70f"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
            className="transition-all duration-200"
          />
        </svg>
      </div>

      {/* Ultra-minimal Fading Telemetry Readout (no boxy border) */}
      <span
        ref={pctTextRef}
        aria-hidden="true"
        className={`mt-1 text-[9px] sm:text-[10px] font-mono tracking-[0.18em] text-[#fac70f]/75 transition-all duration-500 pointer-events-none ${
          isHighlighted
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-1"
        }`}
      >
        00%
      </span>
    </aside>
  );
};

export default WheelScroller;
