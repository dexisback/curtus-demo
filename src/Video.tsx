import React from "react";
import { Timegroup, Video as EfVideo } from "@editframe/react";

/* ------------------------------------------------------------------ */
/*  Curtus Product Launch — High-agency demo video                    */
/*  Duration: ~66s  |  1920x1080  |  Warm film-grade palette          */
/* ------------------------------------------------------------------ */

const SceneLabel = ({
  children,
  sub,
  delay = 0,
  align = "center",
}: {
  children: React.ReactNode;
  sub?: React.ReactNode;
  delay?: number;
  align?: "left" | "center" | "right";
}) => {
  const alignClass =
    align === "left"
      ? "left-16"
      : align === "right"
      ? "right-16"
      : "left-1/2 -translate-x-1/2";

  return (
    <div
      className={`absolute bottom-28 ${alignClass} z-20 flex flex-col items-${align === "center" ? "center" : align} gap-3`}
    >
      <div
        className="animate-spring-up opacity-0"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="micro-badge rounded-2xl border border-white/10 bg-[#1a1a1a]/75 px-8 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <h2 className="text-4xl font-bold tracking-tight text-[#faf8f5] text-shadow-premium">
            {children}
          </h2>
        </div>
      </div>
      {sub && (
        <div
          className="animate-spring-up opacity-0"
          style={{ animationDelay: `${delay + 200}ms` }}
        >
          <p className="text-lg font-medium text-[#e5ddd3]/90 text-shadow-premium">
            {sub}
          </p>
        </div>
      )}
    </div>
  );
};

const FeatureBadge = ({
  children,
  delay = 0,
  x = 0,
  y = 0,
}: {
  children: React.ReactNode;
  delay?: number;
  x?: number;
  y?: number;
}) => (
  <div
    className="absolute z-20 animate-badge-pop opacity-0"
    style={{
      animationDelay: `${delay}ms`,
      left: x ? `${x}px` : undefined,
      top: y ? `${y}px` : undefined,
    }}
  >
    <div className="micro-badge rounded-xl border border-[#c79a7a]/30 bg-[#1a1a1a]/80 px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <span className="text-sm font-semibold text-[#c79a7a]">{children}</span>
    </div>
  </div>
);

const WarmOverlay = () => (
  <div className="pointer-events-none absolute inset-0 z-10 warm-overlay" />
);

const Vignette = () => (
  <div
    className="pointer-events-none absolute inset-0 z-10"
    style={{
      background:
        "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 50%, rgba(15,15,15,0.35) 100%)",
    }}
  />
);

const SceneVideo = ({
  srcIn,
  srcOut,
  zoom = false,
}: {
  srcIn: string;
  srcOut: string;
  zoom?: boolean;
}) => {
  const durSec = parseInt(srcOut) - parseInt(srcIn);
  return (
    <>
      {/* @ts-ignore */}
      <EfVideo
        src="/src/assets/demo.mp4"
        sourcein={srcIn}
        sourceout={srcOut}
        duration={`${durSec}s`}
        className={`absolute inset-0 size-full object-cover grade-cinematic ${zoom ? "animate-zoom-in-slow" : ""}`}
      />
      <WarmOverlay />
      <Vignette />
    </>
  );
};

/* ------------------------------------------------------------------ */
/*  Main Composition                                                    */
/* ------------------------------------------------------------------ */

export const Video = () => {
  return (
    <Timegroup
      workbench
      mode="sequence"
      className="relative h-[1080px] w-[1920px] overflow-hidden bg-[#0f0f0f]"
    >
      {/* SCENE 1 — Intro (0s → 4s) */}
      <Timegroup
        mode="fixed"
        duration="4s"
        className="absolute flex h-full w-full items-center justify-center bg-[#0f0f0f] bg-grain"
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(199,154,122,0.15) 0%, transparent 70%)",
          }}
        />

        <div className="animate-spring-up flex flex-col items-center gap-5 opacity-0">
          <h1 className="text-[8rem] font-black tracking-tighter text-[#faf8f5]">
            Curtus
          </h1>
          <div className="h-1 w-24 rounded-full bg-[#c79a7a]" />
        </div>

        <div
          className="animate-spring-down absolute bottom-40 flex flex-col items-center gap-3 opacity-0"
          style={{ animationDelay: "400ms" }}
        >
          <p className="text-2xl font-medium tracking-wide text-[#e5ddd3]/80">
            Study smarter. Not harder.
          </p>
          <div className="animate-float-gentle flex items-center gap-2 text-sm text-[#8b9d83]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#8b9d83]" />
            <span>Built for the grind</span>
          </div>
        </div>
      </Timegroup>

      {/* SCENE 2 — Dashboard (4s → 14s) */}
      <Timegroup
        mode="fixed"
        duration="10s"
        className="absolute h-full w-full overflow-hidden"
      >
        {/* @ts-ignore */}
        <EfVideo
          src="/src/assets/demo.mp4"
          className="absolute inset-0 size-full object-cover grade-cinematic animate-zoom-in-slow"
        />
        <WarmOverlay />
        <Vignette />
        <SceneLabel delay={300} sub="Everything you need. Nothing you don't.">
          Your entire workflow.
        </SceneLabel>
      </Timegroup>

      {/* SCENE 3 — Leaderboard (14s → 24s) */}
      <Timegroup
        mode="fixed"
        duration="10s"
        className="absolute h-full w-full overflow-hidden"
      >
        <SceneVideo srcIn="42s" srcOut="52s" />
        <SceneLabel delay={300} sub="See where you stand. Climb higher.">
          Compete. Climb. Repeat.
        </SceneLabel>
      </Timegroup>

      {/* SCENE 4 — Todo (24s → 34s) */}
      <Timegroup
        mode="fixed"
        duration="10s"
        className="absolute h-full w-full overflow-hidden"
      >
        <SceneVideo srcIn="78s" srcOut="88s" />
        <SceneLabel delay={300} sub="Daily, yearly, deadlines — all locked in.">
          Tasks that actually stick.
        </SceneLabel>
      </Timegroup>

      {/* SCENE 5 — Rooms + Create (34s → 46s) */}
      <Timegroup
        mode="fixed"
        duration="12s"
        className="absolute h-full w-full overflow-hidden"
      >
        <SceneVideo srcIn="50s" srcOut="62s" />
        <SceneLabel delay={300} sub="Jump in. Study together. Stay locked in.">
          Study together, live.
        </SceneLabel>

        <FeatureBadge delay={1200} x={28} y={920}>
          Create New →
        </FeatureBadge>
      </Timegroup>

      {/* SCENE 6 — Library / WhiteNoise (46s → 56s) */}
      <Timegroup
        mode="fixed"
        duration="10s"
        className="absolute h-full w-full overflow-hidden"
      >
        <SceneVideo srcIn="105s" srcOut="115s" />
        <SceneLabel delay={300} sub="Save links. Watch later. Focus deeper.">
          White noise. Deep focus.
        </SceneLabel>

        <FeatureBadge delay={1200} x={28} y={780}>
          White Noise →
        </FeatureBadge>
      </Timegroup>

      {/* SCENE 7 — Outro (56s → 66s) */}
      <Timegroup
        mode="fixed"
        duration="10s"
        className="absolute flex h-full w-full items-center justify-center bg-[#0f0f0f] bg-grain"
      >
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(199,154,122,0.18) 0%, transparent 70%)",
          }}
        />

        <div className="flex flex-col items-center gap-6">
          <div className="animate-spring-up opacity-0">
            <h2 className="text-6xl font-bold tracking-tight text-[#faf8f5]">
              Curtus
            </h2>
          </div>

          <div
            className="animate-spring-up opacity-0"
            style={{ animationDelay: "300ms" }}
          >
            <p className="text-2xl font-medium text-[#e5ddd3]/80">
              Built for the grind.
            </p>
          </div>

          <div
            className="animate-spring-scale mt-4 opacity-0"
            style={{ animationDelay: "600ms" }}
          >
            <div className="animate-float-gentle flex items-center gap-3 rounded-full border border-[#c79a7a]/40 bg-[#c79a7a]/10 px-8 py-4 backdrop-blur-md">
              <span className="text-lg font-semibold text-[#c79a7a]">
                Start your session
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#c79a7a]"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </div>

          <div
            className="animate-fade-in mt-6 opacity-0"
            style={{ animationDelay: "1000ms" }}
          >
            <p className="text-sm text-[#e5ddd3]/50">
              Your desk. Your rules. Your flow.
            </p>
          </div>
        </div>
      </Timegroup>
    </Timegroup>
  );
};
