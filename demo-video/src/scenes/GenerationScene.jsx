import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONT, fi } from "../constants";

const STAGES = [
  { pct: 5, label: "Retrieving expert corrections from database…" },
  { pct: 20, label: "Generating step-by-step protocol…" },
  { pct: 45, label: "Selecting reagents and catalog numbers…" },
  { pct: 70, label: "Estimating budget, timeline and validation criteria…" },
  { pct: 92, label: "Finalising experiment plan…" },
  { pct: 100, label: "Done — loading your plan" },
];

// Simple beaker SVG that "fills" based on progress
const Beaker = ({ fillPct }) => (
  <svg width={72} height={88} viewBox="0 0 72 88" fill="none">
    {/* Beaker body clip */}
    <defs>
      <clipPath id="beaker-clip">
        <path d="M10 28 L4 80 Q4 84 8 84 H64 Q68 84 68 80 L62 28 Z" />
      </clipPath>
    </defs>
    {/* Fill */}
    <rect
      x={4}
      y={84 - (56 * fillPct) / 100}
      width={64}
      height={(56 * fillPct) / 100}
      fill={`rgba(29,78,216,0.25)`}
      clipPath="url(#beaker-clip)"
    />
    {/* Outline */}
    <path
      d="M10 28 L4 80 Q4 84 8 84 H64 Q68 84 68 80 L62 28 Z"
      stroke={COLORS.accent}
      strokeWidth={2.5}
      fill="none"
    />
    {/* Neck */}
    <rect x={22} y={4} width={28} height={26} rx={2} stroke={COLORS.accent} strokeWidth={2.5} fill="none" />
    {/* Bubbles */}
    {fillPct > 20 && (
      <>
        <circle cx={28} cy={65} r={3} fill={COLORS.accent} opacity={0.4} />
        <circle cx={44} cy={55} r={2} fill={COLORS.teal} opacity={0.5} />
        <circle cx={36} cy={72} r={2.5} fill={COLORS.accent} opacity={0.35} />
      </>
    )}
  </svg>
);

export const GenerationScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  // Progress goes 0 → 100 over the whole scene
  const progressPct = interpolate(frame, [10, durationInFrames - 15], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Determine current stage label
  let currentStage = STAGES[0];
  for (const s of STAGES) {
    if (progressPct >= s.pct - 2) currentStage = s;
  }

  const modalOp = fi(frame, 8, 15);
  const modalScale = fi(frame, 8, 15, 0.93, 1);

  // Beaker bob animation
  const bobY = Math.sin(frame * 0.12) * 4;

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOp,
        background: "rgba(15,23,42,0.97)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Blurred bg hint */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Modal card */}
      <div
        style={{
          opacity: modalOp,
          transform: `scale(${modalScale}) translateY(${bobY * 0.3}px)`,
          background: COLORS.surface,
          borderRadius: 14,
          padding: "36px 48px",
          width: 460,
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* Beaker */}
        <div style={{ transform: `translateY(${bobY}px)` }}>
          <Beaker fillPct={progressPct} />
        </div>

        {/* Title */}
        <div>
          <div
            style={{
              fontFamily: FONT.sans,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.ink,
              textAlign: "center",
              marginBottom: 4,
            }}
          >
            Generating Your Experiment Plan
          </div>
          <div style={{ fontFamily: FONT.sans, fontSize: 12, color: COLORS.muted, textAlign: "center" }}>
            This typically takes 30–60 seconds
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ width: "100%" }}>
          <div
            style={{
              height: 6,
              background: COLORS.surface2,
              borderRadius: 99,
              overflow: "hidden",
              marginBottom: 10,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progressPct}%`,
                background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal})`,
                borderRadius: 99,
                transition: "width 0.1s",
              }}
            />
          </div>

          {/* Stage label */}
          <div
            style={{
              fontFamily: FONT.mono,
              fontSize: 11,
              color: COLORS.accent,
              textAlign: "center",
              minHeight: 18,
            }}
          >
            {currentStage.label}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: 4,
            }}
          >
            <span style={{ fontFamily: FONT.mono, fontSize: 11, color: COLORS.muted }}>
              {Math.round(progressPct)}%
            </span>
          </div>
        </div>

        {/* Stage dots */}
        <div style={{ display: "flex", gap: 6 }}>
          {STAGES.slice(0, 5).map((s, i) => (
            <div
              key={i}
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: progressPct >= s.pct ? COLORS.accent : COLORS.border,
                transition: "background 0.3s",
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
