import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, HYPOTHESIS, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { Logo } from "../components/Logo";

export const LandingScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOpacity = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  // Typing animation: chars reveal from frame 25 to frame 155
  const charsToShow = Math.floor(
    fi(frame, 25, 130, 0, HYPOTHESIS.length)
  );
  const typedText = HYPOTHESIS.slice(0, charsToShow);
  const cursorVisible = charsToShow < HYPOTHESIS.length && frame % 14 < 8;

  // Button pulse at end
  const btnScale = charsToShow >= HYPOTHESIS.length
    ? 1 + 0.018 * Math.sin((frame - 160) * 0.18)
    : 1;

  const contentOp = fi(frame, 5, 18);
  const contentY = fi(frame, 5, 18, 20, 0);

  const examplesOp = fi(frame, 18, 18);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity, background: "#0f172a" }}>
      <BrowserChrome url="labprocure.app">
        <div
          style={{
            width: "100%",
            height: "100%",
            background: COLORS.bg,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            fontFamily: FONT.sans,
            position: "relative",
          }}
        >
          {/* Dot grid */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              opacity: 0.5,
              pointerEvents: "none",
            }}
          />

          {/* Top loading bar — subtle stripe */}
          <div style={{ height: 3, background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.teal})`, width: "100%", flexShrink: 0 }} />

          {/* Nav */}
          <div
            style={{
              height: 52,
              borderBottom: `1px solid ${COLORS.border}`,
              background: COLORS.surface,
              display: "flex",
              alignItems: "center",
              padding: "0 28px",
              gap: 10,
              flexShrink: 0,
              position: "relative",
              zIndex: 1,
            }}
          >
            <Logo size={22} />
            <span style={{ fontWeight: 700, fontSize: 15, color: COLORS.ink }}>LabProcure</span>
            <span
              style={{
                fontFamily: FONT.mono,
                fontSize: 10,
                color: COLORS.muted,
                background: COLORS.surface2,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 4,
                padding: "1px 5px",
              }}
            >
              v1.0.0
            </span>
          </div>

          {/* Hero content */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 40px",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                opacity: contentOp,
                transform: `translateY(${contentY}px)`,
                width: "100%",
                maxWidth: 620,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              {/* Heading */}
              <h1
                style={{
                  margin: 0,
                  textAlign: "center",
                  fontSize: 46,
                  fontWeight: 800,
                  color: COLORS.ink,
                  lineHeight: 1.15,
                  letterSpacing: "-0.5px",
                }}
              >
                From Hypothesis to{" "}
                <em
                  style={{
                    fontStyle: "italic",
                    color: COLORS.accent,
                    fontFamily: "Georgia, serif",
                  }}
                >
                  Runnable Experiment
                </em>
              </h1>

              <p
                style={{
                  margin: 0,
                  textAlign: "center",
                  fontSize: 15,
                  color: COLORS.body,
                  lineHeight: 1.6,
                  maxWidth: 520,
                }}
              >
                Enter a scientific question. We check prior literature, then generate a
                complete, operationally grounded lab protocol.
              </p>

              {/* Textarea */}
              <div
                style={{
                  width: "100%",
                  background: COLORS.surface,
                  border: `2px solid ${charsToShow > 0 ? COLORS.accent : COLORS.border}`,
                  borderRadius: 10,
                  padding: "14px 16px",
                  boxShadow: charsToShow > 0
                    ? `0 0 0 3px ${COLORS.accentLight}`
                    : "0 1px 4px rgba(0,0,0,0.06)",
                  transition: "border-color 0.2s",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT.sans,
                    fontSize: 14,
                    color: typedText ? COLORS.ink : COLORS.muted,
                    lineHeight: 1.6,
                    minHeight: 56,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                  }}
                >
                  {typedText || "Be specific — name the intervention, outcome, and threshold"}
                  {cursorVisible && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 2,
                        height: "1.1em",
                        background: COLORS.accent,
                        marginLeft: 1,
                        verticalAlign: "text-bottom",
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 10,
                    borderTop: `1px solid ${COLORS.border}`,
                    paddingTop: 10,
                  }}
                >
                  <span style={{ fontSize: 11, color: COLORS.muted, fontFamily: FONT.mono }}>
                    {charsToShow} chars · ⌘↵ to submit
                  </span>
                  <button
                    style={{
                      background: COLORS.accent,
                      color: "#fff",
                      border: "none",
                      borderRadius: 7,
                      padding: "7px 18px",
                      fontSize: 13,
                      fontWeight: 600,
                      fontFamily: FONT.sans,
                      cursor: "pointer",
                      transform: `scale(${btnScale})`,
                      boxShadow: "0 2px 8px rgba(29,78,216,0.4)",
                    }}
                  >
                    Analyse →
                  </button>
                </div>
              </div>

              {/* Example chips */}
              <div style={{ opacity: examplesOp, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
                {[
                  "CRP biosensor in whole blood",
                  "Lactobacillus gut permeability",
                  "Trehalose cryoprotection",
                ].map((ex, i) => (
                  <div
                    key={i}
                    style={{
                      fontSize: 11,
                      color: COLORS.accent,
                      border: `1px solid ${COLORS.accent}`,
                      borderRadius: 6,
                      padding: "4px 10px",
                      fontFamily: FONT.sans,
                      background: COLORS.accentLight,
                    }}
                  >
                    {ex}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              textAlign: "center",
              padding: "10px 0",
              fontSize: 11,
              color: COLORS.muted,
              fontFamily: FONT.sans,
              borderTop: `1px solid ${COLORS.border}`,
              flexShrink: 0,
              position: "relative",
              zIndex: 1,
            }}
          >
            Hack-Nation × World Bank Youth Summit · Global AI Hackathon 2026
          </div>
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
