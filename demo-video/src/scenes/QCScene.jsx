import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, HYPOTHESIS, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";

export const QCScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  const cardOp = fi(frame, 8, 18);
  const cardY = fi(frame, 8, 18, 18, 0);

  const badgeOp = fi(frame, 22, 20);
  const badgeScale = fi(frame, 22, 20, 0.7, 1);

  const ref1Op = fi(frame, 35, 15);
  const ref2Op = fi(frame, 45, 15);
  const ref3Op = fi(frame, 55, 15);

  const btnOp = fi(frame, 70, 15);

  return (
    <AbsoluteFill style={{ opacity: sceneOp, background: "#0f172a" }}>
      <BrowserChrome url="labprocure.app/qc">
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
          <NavBar crumbs={["Literature QC"]} />

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "28px 40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div style={{ width: "100%", maxWidth: 640 }}>

              {/* Hypothesis card */}
              <div
                style={{
                  opacity: cardOp,
                  transform: `translateY(${cardY}px)`,
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 8,
                  padding: "14px 18px",
                  fontSize: 13,
                  color: COLORS.body,
                  lineHeight: 1.6,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 10, color: COLORS.muted, fontFamily: FONT.mono, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Hypothesis
                </div>
                {HYPOTHESIS}
              </div>

              {/* Novelty badge */}
              <div
                style={{
                  opacity: badgeOp,
                  transform: `scale(${badgeScale})`,
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 8,
                  padding: "16px 18px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  marginBottom: 16,
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: COLORS.warning,
                    flexShrink: 0,
                    marginTop: 4,
                    boxShadow: `0 0 0 4px rgba(217,119,6,0.15)`,
                  }}
                />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.warning, marginBottom: 4 }}>
                    Similar Work Exists
                  </div>
                  <div style={{ fontSize: 12, color: COLORS.body, lineHeight: 1.5 }}>
                    Related protocols have been published. Review references below before generating your plan.
                  </div>
                </div>
              </div>

              {/* References */}
              <div style={{ fontSize: 11, color: COLORS.muted, fontFamily: FONT.mono, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
                Literature Snapshot
              </div>

              {MOCK.references.map((ref, i) => {
                const ops = [ref1Op, ref2Op, ref3Op];
                return (
                  <div
                    key={ref.id}
                    style={{
                      opacity: ops[i],
                      background: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 7,
                      padding: "12px 14px",
                      marginBottom: 8,
                      display: "flex",
                      gap: 10,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    }}
                  >
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: COLORS.accentLight,
                        color: COLORS.accent,
                        fontSize: 10,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontFamily: FONT.mono,
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.ink, lineHeight: 1.4, marginBottom: 3 }}>
                        {ref.title}
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.muted }}>
                        {ref.venue} · {ref.year} ·{" "}
                        <span style={{ color: COLORS.accent }}>{ref.url}</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* CTA */}
              <div
                style={{
                  opacity: btnOp,
                  marginTop: 16,
                  background: COLORS.accent,
                  color: "#fff",
                  borderRadius: 8,
                  padding: "12px 0",
                  textAlign: "center",
                  fontSize: 14,
                  fontWeight: 600,
                  boxShadow: "0 2px 8px rgba(29,78,216,0.35)",
                }}
              >
                Proceed to Plan Generation →
              </div>

            </div>
          </div>
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
