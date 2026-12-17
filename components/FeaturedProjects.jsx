"use client";

import { useState, useCallback, memo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Smartphone,
  Cpu,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Radio,
} from "lucide-react";
import { FaGooglePlay } from "react-icons/fa";
import {
  playTechTick,
  playTechChirp,
  playTechPop,
  playTechDataPacketSwipe,
} from "@/lib/techSound";

const FEATURED_PROJECTS = [
  {
    id: "gideon",
    num: "01",
    sysId: "SYS_PRJ_02",
    title: "Gideon",
    shortName: "GIDEON",
    category: "Voice-First AI OS",
    status: "IN_DEVELOPMENT",
    accent: "gold",
    botCue:
      "TARGET LOCKED: GIDEON — Voice-first personal AI OS fusing local Ollama inference, Google Gemini, MediaPipe gestures & n8n automation.",
    description:
      "Voice-first AI assistant evolving into a personal AI operating system, combining local Ollama models, Google Gemini, MediaPipe gesture control, FastAPI, and n8n workflow automation.",
    stack: ["Ollama", "Python", "FastAPI", "MediaPipe", "n8n", "React"],
    extraStackCount: 5,
    image: "/assets/gideon/gideon1.png",
    images: [
      "/assets/gideon/gideon1.png",
      "/assets/gideon/gideon2.png",
      "/assets/gideon/gideon3.png",
      "/assets/gideon/gideon4.png",
    ],
    live: "https://lnk.bio/pakhreen",
    ctaLabel: "Project Overview",
  },
  {
    id: "aivora",
    num: "02",
    sysId: "SYS_PRJ_03",
    title: "AIVORA – Private Dining AI",
    shortName: "AIVORA",
    category: "Realtime Voice AI Platform",
    status: "IN_DEVELOPMENT",
    accent: "gold",
    botCue:
      "TARGET LOCKED: AIVORA — Real-time conversational dining platform powered by OpenAI Realtime API, WebRTC, Next.js 16 & PostgreSQL.",
    description:
      "AI-powered private dining and restaurant ordering platform using OpenAI's Realtime API and WebRTC so guests explore menus and place orders through natural voice.",
    stack: ["OpenAI Realtime", "Next.js", "WebRTC", "Node.js", "PostgreSQL", "Prisma"],
    extraStackCount: 8,
    image: "/assets/aivora/aivora1.png",
    images: [
      "/assets/aivora/aivora1.png",
      "/assets/aivora/aivora2.png",
      "/assets/aivora/aivora3.png",
    ],
    live: "https://lnk.bio/pakhreen",
    ctaLabel: "Project Overview",
  },
  {
    id: "handihub",
    num: "03",
    sysId: "SYS_PRJ_06",
    title: "Handi-Hub Web App",
    shortName: "HANDI-HUB",
    category: "Full-Stack E-Commerce",
    status: "ACADEMIC_CAPSTONE",
    accent: "gold",
    botCue:
      "TARGET LOCKED: HANDI-HUB — Master's IT capstone e-commerce platform engineered with ASP.NET Core, JWT auth, React & MySQL.",
    description:
      "Full-stack e-commerce platform built for my Master's in IT featuring a JWT-secured ASP.NET Core & C# backend, React storefront, and scalable MySQL inventory engine.",
    stack: ["ASP.NET Core", "C#", "React", "JWT Security", "MySQL", "REST APIs"],
    extraStackCount: 1,
    image: "/assets/work/handihub.png",
    images: ["/assets/work/handihub.png"],
    github: {
      frontend: "https://github.com/marktmng/handi-hub-front.git",
      backend: "https://github.com/marktmng/handi_hub.git",
    },
    ctaLabel: "Source Code",
  },
  {
    id: "wirem",
    num: "04",
    sysId: "SYS_PRJ_08",
    title: "WiRem",
    shortName: "WIREM",
    category: "Android Mobile App",
    status: "CLOSED_TESTING",
    isMobile: true,
    accent: "emerald",
    botCue:
      "TARGET LOCKED: WIREM — Context-aware Wi-Fi reminder app for Android using React Native, Expo & native Kotlin ConnectivityManager.",
    description:
      "Cross-platform Wi-Fi reminder app built with React Native, Expo, and native Android Kotlin services that triggers arrival, departure, and voice alerts on SSID events.",
    stack: ["React Native", "Expo", "Kotlin", "Android SDK", "TypeScript", "Wi-Fi APIs"],
    extraStackCount: 6,
    image: "/assets/work/wirem.png",
    images: ["/assets/work/wirem.png"],
    live: "https://groups.google.com/u/4/g/wirem-app-testers",
    ctaLabel: "Join Android Test",
  },
];

// Ultra-lightweight inline SVG AI Guide Drone (zero external assets, GPU-composited CSS animations)
const AiGuideBot = memo(({ activeIndex, isEmerald }) => {
  // Subtle eye & pointer shift depending on which of the 4 cards is targeted
  const isLeftCol = activeIndex % 2 === 0;
  const eyeShiftX = isLeftCol ? -2.2 : 2.2;
  const pointerRotate = isLeftCol ? 14 : -14;
  const glowColor = isEmerald ? "#10B981" : "#fac70f";
  const accentColor = isEmerald ? "#34D399" : "#B5892D";

  return (
    <div
      className="relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center select-none"
      aria-hidden="true"
    >
      {/* Ambient pulsing radar halo */}
      <span
        className="absolute inset-1 rounded-full opacity-25 blur-md transition-colors duration-300 motion-reduce:animate-none animate-pulse"
        style={{ backgroundColor: glowColor }}
      />

      <svg
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 ai-bot-float motion-reduce:animate-none"
      >
        {/* Antenna stem & live beacon */}
        <line
          x1="44"
          y1="14"
          x2="44"
          y2="23"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="44" cy="11" r="3.5" fill={glowColor} className="animate-pulse" />
        <circle
          cx="44"
          cy="11"
          r="6.5"
          stroke={glowColor}
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />

        {/* Side ear sensors */}
        <rect
          x="13"
          y="35"
          width="5"
          height="14"
          rx="2.5"
          fill="#1b1b19"
          stroke={accentColor}
          strokeWidth="1.5"
        />
        <rect
          x="70"
          y="35"
          width="5"
          height="14"
          rx="2.5"
          fill="#1b1b19"
          stroke={accentColor}
          strokeWidth="1.5"
        />

        {/* Bot head chassis */}
        <rect
          x="19"
          y="23"
          width="50"
          height="38"
          rx="13"
          fill="#151513"
          stroke={accentColor}
          strokeWidth="1.8"
        />

        {/* Visor glass */}
        <rect
          x="25"
          y="30"
          width="38"
          height="22"
          rx="7"
          fill="#0a0a09"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Scanning eyes that track left/right column */}
        <g
          style={{
            transform: `translateX(${eyeShiftX}px)`,
            transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <rect
            x="32"
            y="37"
            width="8"
            height="8"
            rx="3"
            fill={glowColor}
            className="ai-bot-blink motion-reduce:animate-none"
          />
          <rect
            x="48"
            y="37"
            width="8"
            height="8"
            rx="3"
            fill={glowColor}
            className="ai-bot-blink motion-reduce:animate-none"
          />
          {/* Micro specular dots */}
          <circle cx="34.5" cy="39.5" r="1.1" fill="#111110" />
          <circle cx="50.5" cy="39.5" r="1.1" fill="#111110" />
        </g>

        {/* Chin status bar */}
        <line
          x1="36"
          y1="56.5"
          x2="52"
          y2="56.5"
          stroke={accentColor}
          strokeOpacity="0.65"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Downward directional targeting pointer chevron */}
        <g
          style={{
            transformOrigin: "44px 68px",
            transform: `rotate(${pointerRotate}deg)`,
            transition: "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <path
            d="M36 68L44 76L52 68"
            stroke={glowColor}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M39 74L44 79L49 74"
            stroke={accentColor}
            strokeOpacity="0.6"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
});
AiGuideBot.displayName = "AiGuideBot";

// Slide animation variants for click & touch swipe carousel
const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 320, damping: 32 },
      opacity: { duration: 0.22 },
      scale: { duration: 0.22 },
    },
  },
  exit: (direction) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { type: "spring", stiffness: 320, damping: 32 },
      opacity: { duration: 0.18 },
      scale: { duration: 0.18 },
    },
  }),
};

// Lightweight Click & Swipe Carousel (lazy-loads only the active slide)
const FeaturedImageCarousel = memo(({ project, isActive, isEmerald }) => {
  const images =
    Array.isArray(project.images) && project.images.length > 0
      ? project.images
      : [project.image];
  const hasMultiple = images.length > 1;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (delta) => {
      setDirection(delta);
      setCurrentIdx((prev) => (prev + delta + images.length) % images.length);
      playTechDataPacketSwipe();
    },
    [images.length]
  );

  const goToSlide = useCallback(
    (targetIdx) => {
      if (targetIdx === currentIdx) return;
      setDirection(targetIdx > currentIdx ? 1 : -1);
      setCurrentIdx(targetIdx);
      playTechTick();
    },
    [currentIdx]
  );

  return (
    <div
      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#0b0b0a] border border-white/10 select-none touch-pan-y"
      tabIndex={hasMultiple ? 0 : undefined}
      role={hasMultiple ? "region" : undefined}
      aria-roledescription={hasMultiple ? "carousel" : undefined}
      aria-label={hasMultiple ? `${project.title} screenshots` : undefined}
      onKeyDown={(e) => {
        if (!hasMultiple) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          paginate(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          paginate(-1);
        }
      }}
    >
      {/* Animated Slide Surface */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={currentIdx}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          drag={hasMultiple ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          onDragEnd={(e, { offset, velocity }) => {
            if (!hasMultiple) return;
            if (offset.x < -40 || velocity.x < -300) {
              paginate(1);
            } else if (offset.x > 40 || velocity.x > 300) {
              paginate(-1);
            }
          }}
          className={`absolute inset-0 w-full h-full ${hasMultiple ? "cursor-grab active:cursor-grabbing" : ""
            }`}
        >
          <Image
            src={images[currentIdx]}
            alt={`${project.title} preview ${currentIdx + 1}`}
            fill
            loading="lazy"
            decoding="async"
            quality={75}
            draggable={false}
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 560px"
            className="object-contain p-2 pointer-events-none transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-[#111110]/70 via-transparent to-transparent pointer-events-none z-10" />

      {/* Multi-view HUD badge */}
      {hasMultiple && (
        <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111110]/85 border border-white/10 backdrop-blur-sm pointer-events-none">
          <Layers className="w-3 h-3 text-[#fac70f]" />
          <span className="text-[10px] font-mono text-white/85 font-medium">
            {images.length} VIEWS
          </span>
          <span className="text-white/30 text-[10px] hidden sm:inline">•</span>
          <span className="text-[9px] font-mono text-[#B5892D] uppercase hidden sm:inline">
            SWIPE / CLICK
          </span>
        </div>
      )}

      {/* Active Target Reticle Pill (top-right when multi-image so pagination stays clear) */}
      {isActive && (
        <div
          className={`absolute ${hasMultiple ? "top-2.5 right-2.5" : "bottom-2.5 left-2.5"
            } z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#111110]/85 border text-[10px] font-mono uppercase tracking-wider backdrop-blur-sm pointer-events-none ${isEmerald
              ? "border-emerald-500/40 text-emerald-300"
              : "border-[#B5892D]/40 text-[#fac70f]"
            }`}
        >
          <Radio className="w-3 h-3 animate-pulse" />
          <span>AI_LOCKED</span>
        </div>
      )}

      {project.isMobile && (
        <div className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-mono backdrop-blur-sm pointer-events-none">
          <Smartphone className="w-3 h-3" />
          <span>Android</span>
        </div>
      )}

      {/* Prev / Next Navigation Buttons */}
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              paginate(-1);
            }}
            aria-label={`Previous ${project.title} screenshot`}
            className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#111110]/85 hover:bg-[#111110] border border-white/15 hover:border-[#fac70f] text-white/80 hover:text-[#fac70f] flex items-center justify-center backdrop-blur-sm transition-all duration-200 shadow-lg hover:scale-105 active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              paginate(1);
            }}
            aria-label={`Next ${project.title} screenshot`}
            className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#111110]/85 hover:bg-[#111110] border border-white/15 hover:border-[#fac70f] text-white/80 hover:text-[#fac70f] flex items-center justify-center backdrop-blur-sm transition-all duration-200 shadow-lg hover:scale-105 active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Pagination Capsule */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-[#111110]/90 border border-white/15 px-2.5 py-1 rounded-full backdrop-blur-sm shadow-xl">
            <span className="text-[10px] font-mono text-[#fac70f] font-semibold pr-0.5">
              {String(currentIdx + 1).padStart(2, "0")}/
              {String(images.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              {images.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToSlide(dotIdx);
                  }}
                  aria-label={`View screenshot ${dotIdx + 1} of ${project.title}`}
                  className={`transition-all duration-300 rounded-full ${dotIdx === currentIdx
                    ? "w-4 h-1.5 bg-[#fac70f] shadow-[0_0_8px_rgba(250,199,15,0.7)]"
                    : "w-1.5 h-1.5 bg-white/35 hover:bg-white/70"
                    }`}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
});
FeaturedImageCarousel.displayName = "FeaturedImageCarousel";

const FeaturedProjectCard = memo(({ project, index, isActive, onActivate }) => {
  const isEmerald = project.accent === "emerald";

  return (
    <motion.article
      id={`featured-${project.id}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        onActivate(index);
        playTechTick();
      }}
      onFocus={() => onActivate(index)}
      className={`group relative rounded-3xl bg-[#141413]/90 border transition-all duration-300 overflow-hidden flex flex-col justify-between backdrop-blur-md ${isActive
        ? isEmerald
          ? "border-emerald-400/60 shadow-[0_0_32px_rgba(16,185,129,0.16)]"
          : "border-[#fac70f]/60 shadow-[0_0_32px_rgba(181,137,45,0.18)]"
        : "border-white/10 hover:border-white/20"
        }`}
    >
      {/* Corner HUD targeting brackets */}
      <span
        aria-hidden="true"
        className={`absolute top-2.5 left-3 text-[10px] font-mono pointer-events-none z-20 transition-colors ${isActive
          ? isEmerald
            ? "text-emerald-400"
            : "text-[#fac70f]"
          : "text-[#B5892D]/35"
          }`}
      >
        ┌
      </span>
      <span
        aria-hidden="true"
        className={`absolute top-2.5 right-3 text-[10px] font-mono pointer-events-none z-20 transition-colors ${isActive
          ? isEmerald
            ? "text-emerald-400"
            : "text-[#fac70f]"
          : "text-[#B5892D]/35"
          }`}
      >
        ┐
      </span>
      <span
        aria-hidden="true"
        className={`absolute bottom-2.5 left-3 text-[10px] font-mono pointer-events-none z-20 transition-colors ${isActive
          ? isEmerald
            ? "text-emerald-400"
            : "text-[#fac70f]"
          : "text-[#B5892D]/35"
          }`}
      >
        └
      </span>
      <span
        aria-hidden="true"
        className={`absolute bottom-2.5 right-3 text-[10px] font-mono pointer-events-none z-20 transition-colors ${isActive
          ? isEmerald
            ? "text-emerald-400"
            : "text-[#fac70f]"
          : "text-[#B5892D]/35"
          }`}
      >
        ┘
      </span>

      {/* Top active laser edge */}
      <div
        aria-hidden="true"
        className={`absolute top-0 inset-x-0 h-[1.5px] transition-opacity duration-300 pointer-events-none z-20 ${isActive ? "opacity-100" : "opacity-0"
          }`}
        style={{
          background: isEmerald
            ? "linear-gradient(90deg, transparent, #34D399, transparent)"
            : "linear-gradient(90deg, transparent, #fac70f, transparent)",
        }}
      />

      <div>
        {/* Telemetry Header Bar */}
        <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${isEmerald
                ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                : "bg-[#B5892D]/15 border-[#B5892D]/35 text-[#fac70f]"
                }`}
            >
              {project.sysId}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/45 truncate">
              {project.category}
            </span>
          </div>

          <span
            className={`flex-shrink-0 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${isEmerald
              ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400"
              : "bg-white/5 border-white/10 text-white/60"
              }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${isEmerald ? "bg-emerald-400 animate-pulse" : "bg-[#fac70f] animate-pulse"
                }`}
            />
            <span className="hidden xs:inline">{project.status.replace("_", " ")}</span>
          </span>
        </div>

        {/* Optimized Image Preview / Click & Swipe Carousel Frame */}
        <div className="px-5">
          <FeaturedImageCarousel
            project={project}
            isActive={isActive}
            isEmerald={isEmerald}
          />
        </div>

        {/* Title, Description & Tech Stack */}
        <div className="p-5 sm:p-6 flex flex-col gap-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-[#fac70f] transition-colors">
              {project.title}
            </h3>
            <span className="text-xs font-mono text-white/30 flex-shrink-0">
              /{project.num}
            </span>
          </div>

          <p className="text-sm text-white/70 leading-relaxed font-light line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.04] border transition-colors ${isEmerald &&
                  (tech.includes("Kotlin") ||
                    tech.includes("Android") ||
                    tech.includes("React Native"))
                  ? "border-emerald-500/30 text-emerald-300"
                  : "border-white/10 text-white/75 group-hover:border-[#B5892D]/30"
                  }`}
              >
                #{tech}
              </span>
            ))}
            {project.extraStackCount > 0 && (
              <span className="px-2 py-1 rounded-lg text-[11px] font-mono bg-white/[0.03] border border-white/5 text-white/40">
                +{project.extraStackCount}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTechChirp()}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-mono font-bold text-[11px] uppercase tracking-wider transition-all duration-200 ${isEmerald
                ? "bg-gradient-to-r from-emerald-500 to-[#B5892D] hover:from-emerald-400 hover:to-[#fac70f] text-[#111110]"
                : "bg-[#B5892D] hover:bg-[#fac70f] text-[#111110]"
                }`}
            >
              {project.isMobile && <FaGooglePlay className="w-3 h-3" />}
              <span>{project.ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : project.github ? (
            <>
              <a
                href={project.github.frontend}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTechChirp()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#B5892D]/50 text-white/85 hover:text-[#fac70f] font-mono text-[11px] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Frontend</span>
              </a>
              <a
                href={project.github.backend}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playTechChirp()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#B5892D]/50 text-white/85 hover:text-[#fac70f] font-mono text-[11px] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Backend</span>
              </a>
            </>
          ) : null}
        </div>

        <Link
          href="/projects"
          onMouseEnter={() => playTechTick()}
          onClick={() => playTechPop()}
          className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-white/55 hover:text-[#fac70f] transition-colors"
        >
          <span>Full Specs</span>
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </motion.article>
  );
});
FeaturedProjectCard.displayName = "FeaturedProjectCard";

const FeaturedProjects = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSelectProject = useCallback((idx, shouldScroll = false) => {
    setActiveIndex(idx);
    playTechChirp();
    if (shouldScroll && typeof document !== "undefined") {
      const target = document.getElementById(`featured-${FEATURED_PROJECTS[idx].id}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, []);

  const activeProject = FEATURED_PROJECTS[activeIndex];
  const isEmerald = activeProject.accent === "emerald";

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="mt-20 sm:mt-28 pt-14 relative"
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: "auto 920px",
      }}
    >
      {/* Top laser divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#B5892D]/35 to-transparent"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#fac70f] bg-[#B5892D]/10 border border-[#B5892D]/30 px-3.5 py-1.5 rounded-full mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>FEATURED_BUILDS // 04 CORE SYSTEMS</span>
            </span>
            <h2
              id="featured-projects-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-light text-white/90 tracking-tight"
            >
              Selected <span className="font-semibold text-white">Projects</span>
            </h2>
          </div>

          <Link
            href="/projects"
            onMouseEnter={() => playTechTick()}
            onClick={() => playTechPop()}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 rounded-xl bg-white/5 hover:bg-[#B5892D]/15 border border-white/10 hover:border-[#B5892D]/50 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#fac70f] transition-all duration-300"
          >
            <span>Explore All Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* AI Robot Guide Console pointing to the 4 projects */}
        <div
          className={`relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-white/[0.06] via-[#151513]/95 to-white/[0.04] border p-4 sm:p-5 mb-6 backdrop-blur-xl transition-colors duration-300 ${isEmerald ? "border-emerald-500/35" : "border-[#B5892D]/35"
            }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Bot + Live Readout */}
            <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
              <AiGuideBot activeIndex={activeIndex} isEmerald={isEmerald} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-widest ${isEmerald ? "text-emerald-400" : "text-[#fac70f]"
                      }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    AI_GUIDE // NAV_UNIT
                  </span>
                  <span className="text-[10px] font-mono text-white/35 hidden sm:inline">
                    • SELECT OR HOVER A MODULE BELOW
                  </span>
                </div>
                <p
                  aria-live="polite"
                  className="text-xs sm:text-sm font-mono text-white/85 leading-relaxed"
                >
                  {activeProject.botCue}
                </p>
              </div>
            </div>

            {/* Quick-Target Selector Pills */}
            <div
              role="tablist"
              aria-label="Highlight featured project"
              className="flex flex-wrap sm:flex-nowrap items-center gap-2 lg:flex-shrink-0"
            >
              {FEATURED_PROJECTS.map((proj, idx) => {
                const selected = idx === activeIndex;
                const projEmerald = proj.accent === "emerald";
                return (
                  <button
                    key={proj.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectProject(idx, true)}
                    className={`flex-1 sm:flex-initial px-3 py-2 rounded-xl font-mono text-[11px] font-semibold uppercase tracking-wider border transition-all duration-200 ${selected
                      ? projEmerald
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.25)]"
                        : "bg-[#B5892D]/25 border-[#fac70f] text-[#fac70f] shadow-[0_0_14px_rgba(250,199,15,0.2)]"
                      : "bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/25"
                      }`}
                  >
                    <span className="opacity-50 mr-1">{proj.num}</span>
                    {proj.shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated pointing conduit directing eyes down to the cards */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center justify-center gap-2 mt-3 pt-2.5 border-t border-white/5 text-[10px] font-mono uppercase tracking-[0.22em] text-white/40"
          >
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#B5892D]/50" />
            <ChevronDown
              className={`w-3.5 h-3.5 ai-pointer-bounce motion-reduce:animate-none ${isEmerald ? "text-emerald-400" : "text-[#fac70f]"
                }`}
            />
            <span>DIRECTING TO {activeProject.shortName} MODULE</span>
            <ChevronDown
              className={`w-3.5 h-3.5 ai-pointer-bounce motion-reduce:animate-none ${isEmerald ? "text-emerald-400" : "text-[#fac70f]"
                }`}
            />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#B5892D]/50" />
          </div>
        </div>

        {/* Responsive 2x2 Grid (1-col mobile, 2-col md+) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={index}
              isActive={activeIndex === index}
              onActivate={setActiveIndex}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
