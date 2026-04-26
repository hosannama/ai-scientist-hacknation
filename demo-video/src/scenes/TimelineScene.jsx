import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";

export const TimelineScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  const headerOp = fi(frame, 5, 15);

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

          {/* Tab bar */}
          <div
            style={{
              opacity: headerOp,
              display: "flex",
              borderBottom: `1px solid ${COLORS.border}`,
              background: COLORS.surface,
              padding: "0 24px",
              flexShrink: 0,
            }}
          >
            {["Budget", "Materials", "Timeline", "Validation"].map((tab) => (
              <div
                key={tab}
                style={{
                  padding: "11px 16px",
                  fontSize: 13,
                  fontWeight: tab === "Timeline" ? 600 : 400,
                  color: tab === "Timeline" ? COLORS.accent : COLORS.muted,
                  borderBottom: tab === "Timeline" ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                }}
              >
                {tab}
              </div>
            ))}
          </div>

          <div style={{ flex: 1, padding: "24px", overflowY: "auto" }}>
            {/* Phase track */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: 0, marginBottom: 28 }}>
              {MOCK.timeline.map((phase, i) => {
                const phaseOp = fi(frame, 10 + i * 18, 20);
                const lineProgress = fi(frame, 20 + i * 18, 20);
                const isLast = i === MOCK.timeline.length - 1;

                return (
                  <div key={i} style={{ opacity: phaseOp, flex: 1, display: "flex", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                      {/* Circle + connector */}
                      <div style={{ display: "flex", alignItems: "center", width: "100%", marginBottom: 12 }}>
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            background: phase.color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#fff",
                            fontSize: 14,
                            fontWeight: 700,
                            flexShrink: 0,
                            boxShadow: `0 0 0 4px ${phase.color}22`,
                          }}
                        >
                          {phase.phase}
                        </div>
                        {!isLast && (
                          <div
                            style={{
                              flex: 1,
                              height: 3,
                              background: COLORS.surface2,
                              position: "relative",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                position: "absolute",
                                inset: 0,
                                background: MOCK.timeline[i + 1]?.color || COLORS.border,
                                transformOrigin: "left",
                                transform: `scaleX(${lineProgress})`,
                              }}
                            />
                          </div>
                        )}
                      </div>

                      {/* Phase info */}
                      <div style={{ padding: "0 4px", width: "100%" }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.ink, marginBottom: 2 }}>
                          {phase.label}
                        </div>
                        <div
                          style={{
                            fontSize: 10,
                            fontFamily: FONT.mono,
                            color: "white",
                            background: phase.color,
                            borderRadius: 4,
                            padding: "2px 6px",
                            display: "inline-block",
                            marginBottom: 8,
                          }}
                        >
                          {phase.days}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Active phase card */}
            {MOCK.timeline.map((phase, i) => {
              const cardOp = fi(frame, 25 + i * 18, 18);
              return (
                <div
                  key={i}
                  style={{
                    opacity: cardOp,
                    background: COLORS.surface,
                    border: `1.5px solid ${phase.color}`,
                    borderRadius: 10,
                    padding: "14px 18px",
                    marginBottom: 10,
                    boxShadow: `0 2px 8px ${phase.color}18`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: phase.color,
                      }}
                    />
                    <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.ink }}>
                      Phase {phase.phase}: {phase.label}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontFamily: FONT.mono,
                        color: phase.color,
                        marginLeft: "auto",
                      }}
                    >
                      {phase.days}
                    </span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {phase.tasks.map((task, ti) => (
                      <div key={ti} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                        <div
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            background: phase.color,
                            flexShrink: 0,
                            marginTop: 5,
                          }}
                        />
                        <span style={{ fontSize: 12, color: COLORS.body, lineHeight: 1.4 }}>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
