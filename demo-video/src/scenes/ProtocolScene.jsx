import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";

const StatPill = ({ label, value, highlight }) => (
  <div
    style={{
      background: highlight ? COLORS.accentLight : COLORS.surface2,
      border: `1px solid ${highlight ? COLORS.accent : COLORS.border}`,
      borderRadius: 8,
      padding: "8px 14px",
      display: "flex",
      flexDirection: "column",
      gap: 2,
    }}
  >
    <span
      style={{
        fontFamily: FONT.sans,
        fontSize: 16,
        fontWeight: 700,
        color: highlight ? COLORS.accent : COLORS.ink,
      }}
    >
      {value}
    </span>
    <span style={{ fontFamily: FONT.sans, fontSize: 10, color: COLORS.muted }}>{label}</span>
  </div>
);

export const ProtocolScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  const headerOp = fi(frame, 5, 15);
  const col1Op = fi(frame, 12, 18);
  const col2Op = fi(frame, 20, 18);

  // Expand step 2 halfway through
  const expandStep2 = frame > 60;

  return (
    <AbsoluteFill style={{ opacity: sceneOp, background: "#0f172a" }}>
      <BrowserChrome url="labprocure.app/plan">
        <div
          style={{
            width: "100%",
            height: "100%",
            background: COLORS.bg,
            display: "flex",
            flexDirection: "column",
            fontFamily: FONT.sans,
            overflow: "hidden",
          }}
        >
          <NavBar crumbs={["Plan"]} />

          {/* Stat bar */}
          <div
            style={{
              opacity: headerOp,
              background: COLORS.surface,
              borderBottom: `1px solid ${COLORS.border}`,
              padding: "10px 24px",
              display: "flex",
              gap: 10,
              flexShrink: 0,
            }}
          >
            <StatPill label="Total Budget" value={MOCK.stats.budget} highlight />
            <StatPill label="Timeline" value={MOCK.stats.timeline} />
            <StatPill label="Protocol Steps" value={MOCK.stats.steps} />
            <StatPill label="Materials" value={MOCK.stats.materials} />
          </div>

          {/* Two-column layout */}
          <div
            style={{
              flex: 1,
              display: "flex",
              gap: 0,
              overflow: "hidden",
            }}
          >
            {/* Left: Protocol Stepper */}
            <div
              style={{
                opacity: col1Op,
                flex: "0 0 52%",
                padding: "18px 20px",
                borderRight: `1px solid ${COLORS.border}`,
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 11, color: COLORS.muted, fontFamily: FONT.mono, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                Protocol · {MOCK.stats.steps} steps · hover any step to suggest a correction
              </div>

              {MOCK.protocol.map((step, i) => {
                const isActive = step.active;
                const isDone = step.done;
                const isExpanded = isActive && expandStep2;

                return (
                  <div
                    key={i}
                    style={{
                      background: isActive ? COLORS.accentLight : isDone ? "#f0fdf4" : COLORS.surface,
                      border: `1.5px solid ${isActive ? COLORS.accent : isDone ? COLORS.success : COLORS.border}`,
                      borderRadius: 8,
                      padding: isExpanded ? "12px 14px" : "9px 14px",
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                    }}
                  >
                    {/* Step number / check */}
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: isDone ? COLORS.success : isActive ? COLORS.accent : COLORS.surface2,
                        border: `2px solid ${isDone ? COLORS.success : isActive ? COLORS.accent : COLORS.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontSize: 9,
                        fontWeight: 700,
                        fontFamily: FONT.mono,
                        color: isDone || isActive ? "#fff" : COLORS.muted,
                      }}
                    >
                      {isDone ? "✓" : step.num}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? COLORS.ink : isDone ? COLORS.success : COLORS.body,
                          lineHeight: 1.45,
                        }}
                      >
                        {step.title}
                      </div>

                      {/* Citations */}
                      {step.citations && (
                        <div style={{ marginTop: 4, display: "flex", gap: 4 }}>
                          {Array.from({ length: step.citations }).map((_, ci) => (
                            <span
                              key={ci}
                              style={{
                                fontSize: 9,
                                background: COLORS.accentLight,
                                color: COLORS.accent,
                                border: `1px solid rgba(29,78,216,0.2)`,
                                borderRadius: 4,
                                padding: "1px 5px",
                                fontFamily: FONT.mono,
                              }}
                            >
                              ref {ci + 1}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Expanded controls */}
                      {isExpanded && (
                        <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                          <div style={{ fontSize: 10, color: COLORS.muted, border: `1px solid ${COLORS.border}`, borderRadius: 5, padding: "3px 8px", background: COLORS.surface }}>
                            ← Prev
                          </div>
                          <div
                            style={{
                              fontSize: 10,
                              color: "#fff",
                              background: COLORS.accent,
                              borderRadius: 5,
                              padding: "3px 8px",
                            }}
                          >
                            Next →
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: placeholder tabs */}
            <div
              style={{
                opacity: col2Op,
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Tab bar */}
              <div
                style={{
                  display: "flex",
                  borderBottom: `1px solid ${COLORS.border}`,
                  background: COLORS.surface,
                  padding: "0 16px",
                }}
              >
                {["Budget", "Materials", "Timeline", "Validation"].map((tab) => (
                  <div
                    key={tab}
                    style={{
                      padding: "10px 14px",
                      fontSize: 12,
                      fontWeight: tab === "Budget" ? 600 : 400,
                      color: tab === "Budget" ? COLORS.accent : COLORS.muted,
                      borderBottom: tab === "Budget" ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                    }}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              {/* Budget preview (right panel) */}
              <div style={{ flex: 1, padding: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ color: COLORS.muted, fontSize: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>📊</div>
                  Budget · Materials · Timeline · Validation
                  <br />
                  <span style={{ fontSize: 11 }}>generated in full — see next panels</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
