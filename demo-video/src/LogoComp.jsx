import { AbsoluteFill } from "remotion";

const BLUE = "#1d4ed8";
const TEAL = "#0891b2";
const INK = "#0f172a";

const LogoMark = ({ size = 80 }) => {
  const gap = size * 0.1;
  const sq = (size - gap) / 2;
  const r = sq * 0.18;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
      <rect x={0} y={0} width={sq} height={sq} rx={r} fill={BLUE} />
      <rect x={sq + gap} y={0} width={sq} height={sq} rx={r} fill={TEAL} />
      <rect x={0} y={sq + gap} width={sq} height={sq} rx={r} fill={TEAL} />
      <rect x={sq + gap} y={sq + gap} width={sq} height={sq} rx={r} fill={BLUE} />
    </svg>
  );
};

export const LogoComp = ({ variant = "icon" }) => {
  if (variant === "icon") {
    return (
      <AbsoluteFill
        style={{
          background: "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <LogoMark size={420} />
      </AbsoluteFill>
    );
  }

  const dark = variant === "dark";

  return (
    <AbsoluteFill
      style={{
        background: dark ? "#0f172a" : "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
        padding: "0 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 36,
        }}
      >
        <LogoMark size={180} />

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 100,
              fontWeight: 800,
              color: dark ? "#ffffff" : INK,
              letterSpacing: "-3px",
              lineHeight: 1,
            }}
          >
            LabProcure
          </span>
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 22,
              color: dark ? "rgba(255,255,255,0.4)" : "#64748b",
              letterSpacing: "0.08em",
              paddingLeft: 4,
            }}
          >
            From Hypothesis to Runnable Experiment
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
