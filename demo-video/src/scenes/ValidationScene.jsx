import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";

export const ValidationScene = () => {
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
                  fontWeight: tab === "Validation" ? 600 : 400,
                  color: tab === "Validation" ? COLORS.accent : COLORS.muted,
                  borderBottom: tab === "Validation" ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                }}
              >
                {tab}
              </div>
            ))}
          </div>

          <div
            style={{
              flex: 1,
              padding: "18px 24px",
              overflowY: "auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              alignContent: "start",
            }}
          >
            {MOCK.validation.map((crit, i) => {
              const cardOp = fi(frame, 8 + i * 14, 18);
              const cardY = fi(frame, 8 + i * 14, 18, 16, 0);

              return (
                <div
                  key={i}
                  style={{
                    opacity: cardOp,
                    transform: `translateY(${cardY}px)`,
                    background: COLORS.surface,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 10,
                    padding: "14px 16px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                  }}
                >
                  {/* Header */}
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.ink }}>{crit.metric}</div>

                  {/* Method */}
                  <div>
                    <div style={{ fontSize: 9, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>
                      Measurement Method
                    </div>
                    <div style={{ fontSize: 11, color: COLORS.body, lineHeight: 1.45 }}>{crit.method}</div>
                  </div>

                  {/* Success */}
                  <div
                    style={{
                      background: "#f0fdf4",
                      border: `1px solid ${COLORS.success}`,
                      borderRadius: 6,
                      padding: "7px 10px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 7,
                    }}
                  >
                    <span style={{ fontSize: 11, color: COLORS.success, fontWeight: 700, flexShrink: 0 }}>✓</span>
                    <div>
                      <div style={{ fontSize: 9, color: COLORS.success, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>
                        Success
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.success, lineHeight: 1.4 }}>{crit.success}</div>
                    </div>
                  </div>

                  {/* Failure */}
                  <div
                    style={{
                      background: "#fff5f5",
                      border: `1px solid ${COLORS.danger}`,
                      borderRadius: 6,
                      padding: "7px 10px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 7,
                    }}
                  >
                    <span style={{ fontSize: 11, color: COLORS.danger, fontWeight: 700, flexShrink: 0 }}>✗</span>
                    <div>
                      <div style={{ fontSize: 9, color: COLORS.danger, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 2 }}>
                        Failure indicator
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.danger, lineHeight: 1.4 }}>{crit.failure}</div>
                    </div>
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
