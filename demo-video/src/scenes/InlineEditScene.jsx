import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLORS, FONT, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";

// Animated mouse cursor
const Cursor = ({ x, y, clicking }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      pointerEvents: "none",
      zIndex: 999,
      transform: "translate(-2px, -2px)",
    }}
  >
    <svg width={22} height={26} viewBox="0 0 22 26" fill="none">
      <path
        d="M2 2 L2 20 L7 15 L11 24 L13 23 L9 14 L16 14 Z"
        fill="white"
        stroke="#374151"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
    {clicking && (
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: `2px solid ${COLORS.accent}`,
          opacity: 0.6,
          transform: "translate(-5px, -5px)",
        }}
      />
    )}
  </div>
);

const CORRECTION_TEXT = "Use pHSE401 vector — higher transformation efficiency in Nicotiana tabacum";
const COMMENT_TEXT = "pCAMBIA showed lower T-DNA insertion rates in our lab's prior runs";

export const InlineEditScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  // Phase timeline (240 frames total = 8s):
  // 0-30:    Page loads, step 2 is visible
  // 30-60:   Cursor moves to step 2, hover highlight appears
  // 60-80:   Edit button appears, cursor moves to it
  // 80-95:   Click — edit panel opens
  // 95-175:  Correction text types in
  // 175-210: Comment text types in
  // 210-225: Cursor moves to Save button
  // 225-235: Click Save
  // 235-240: Toast appears

  const hoverPhase = frame >= 30;
  const editBtnPhase = frame >= 60;
  const editOpenPhase = frame >= 80;
  const editPanelOp = fi(frame, 80, 15);

  // Cursor position: moves from center right to step area
  const cursorX = interpolate(
    frame,
    [20, 50, 70, 90, 220, 230],
    [700, 380, 440, 380, 380, 408],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(
    frame,
    [20, 50, 70, 90, 220, 230],
    [340, 260, 262, 260, 360, 378],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const clicking = (frame >= 88 && frame <= 96) || (frame >= 228 && frame <= 236);

  // Typing: correction text (frames 95-175)
  const corrChars = Math.floor(fi(frame, 95, 80, 0, CORRECTION_TEXT.length));
  const corrText = CORRECTION_TEXT.slice(0, corrChars);

  // Typing: comment (frames 175-210)
  const commChars = Math.floor(fi(frame, 175, 35, 0, COMMENT_TEXT.length));
  const commText = COMMENT_TEXT.slice(0, commChars);

  const corrCursor = frame >= 95 && frame < 175 && frame % 12 < 7;
  const commCursor = frame >= 175 && frame < 210 && frame % 12 < 7;

  // Toast
  const toastOp = fi(frame, 233, 12);
  const toastX = fi(frame, 233, 12, 40, 0);

  const showCorrections = frame >= 233;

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
            position: "relative",
          }}
        >
          <NavBar crumbs={["Plan"]} corrections={showCorrections ? 1 : 0} />

          {/* Stat bar */}
          <div
            style={{
              background: COLORS.surface,
              borderBottom: `1px solid ${COLORS.border}`,
              padding: "8px 24px",
              display: "flex",
              gap: 10,
              flexShrink: 0,
            }}
          >
            {[
              { l: "Total Budget", v: "$1,450", hi: true },
              { l: "Timeline", v: "Day 1–49" },
              { l: "Protocol Steps", v: "8" },
              { l: "Materials", v: "7" },
            ].map((p, i) => (
              <div
                key={i}
                style={{
                  background: p.hi ? COLORS.accentLight : COLORS.surface2,
                  border: `1px solid ${p.hi ? COLORS.accent : COLORS.border}`,
                  borderRadius: 6,
                  padding: "6px 12px",
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: p.hi ? COLORS.accent : COLORS.ink }}>{p.v}</div>
                <div style={{ fontSize: 9, color: COLORS.muted }}>{p.l}</div>
              </div>
            ))}
          </div>

          {/* Two-column */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            {/* Protocol column */}
            <div
              style={{
                flex: "0 0 55%",
                padding: "16px 18px",
                borderRight: `1px solid ${COLORS.border}`,
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div style={{ fontSize: 10, color: COLORS.muted, fontFamily: FONT.mono, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
                Protocol · hover any step to suggest a correction
              </div>

              {MOCK.protocol.map((step, i) => {
                const isStep2 = i === 1;
                const isHovered = isStep2 && hoverPhase && !editOpenPhase;
                const isEditing = isStep2 && editOpenPhase;

                return (
                  <div key={i}>
                    <div
                      style={{
                        background: isEditing
                          ? COLORS.accentLight
                          : step.done
                          ? "#f0fdf4"
                          : step.active
                          ? COLORS.accentLight
                          : COLORS.surface,
                        border: `1.5px solid ${
                          isEditing || isHovered
                            ? COLORS.accent
                            : step.done
                            ? COLORS.success
                            : step.active
                            ? COLORS.accent
                            : COLORS.border
                        }`,
                        borderRadius: 8,
                        padding: "9px 14px",
                        display: "flex",
                        gap: 10,
                        alignItems: "flex-start",
                        position: "relative",
                        boxShadow: isHovered || isEditing
                          ? `0 0 0 3px ${COLORS.accentLight}`
                          : "none",
                      }}
                    >
                      <div
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          background: step.done
                            ? COLORS.success
                            : step.active || isEditing
                            ? COLORS.accent
                            : COLORS.surface2,
                          border: `2px solid ${
                            step.done ? COLORS.success : step.active || isEditing ? COLORS.accent : COLORS.border
                          }`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: 9,
                          fontWeight: 700,
                          fontFamily: FONT.mono,
                          color: step.done || step.active || isEditing ? "#fff" : COLORS.muted,
                        }}
                      >
                        {step.done ? "✓" : step.num}
                      </div>

                      <div style={{ flex: 1, fontSize: 12, color: step.done ? COLORS.success : COLORS.body, lineHeight: 1.45 }}>
                        {step.title}
                        {step.citations && (
                          <div style={{ marginTop: 3, display: "flex", gap: 4 }}>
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
                      </div>

                      {/* Edit button on hover */}
                      {isHovered && editBtnPhase && (
                        <div
                          style={{
                            position: "absolute",
                            top: 6,
                            right: 8,
                            background: COLORS.accent,
                            color: "#fff",
                            fontSize: 10,
                            fontWeight: 600,
                            borderRadius: 5,
                            padding: "3px 8px",
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                          }}
                        >
                          ✏ Edit
                        </div>
                      )}
                    </div>

                    {/* Inline edit panel */}
                    {isEditing && (
                      <div
                        style={{
                          opacity: editPanelOp,
                          background: COLORS.surface,
                          border: `1.5px solid ${COLORS.accent}`,
                          borderTop: "none",
                          borderRadius: "0 0 8px 8px",
                          padding: "12px 14px",
                          boxShadow: `0 4px 12px rgba(29,78,216,0.15)`,
                        }}
                      >
                        {/* Correction textarea */}
                        <div style={{ fontSize: 10, color: COLORS.muted, marginBottom: 5 }}>
                          Corrected text
                        </div>
                        <div
                          style={{
                            background: COLORS.accentLight,
                            border: `1.5px solid ${COLORS.accent}`,
                            borderRadius: 6,
                            padding: "8px 10px",
                            fontSize: 12,
                            color: COLORS.ink,
                            minHeight: 44,
                            lineHeight: 1.5,
                            marginBottom: 10,
                            fontFamily: FONT.sans,
                          }}
                        >
                          {corrText || <span style={{ color: COLORS.muted }}>Type your correction…</span>}
                          {corrCursor && (
                            <span
                              style={{
                                display: "inline-block",
                                width: 2,
                                height: "1em",
                                background: COLORS.accent,
                                marginLeft: 1,
                                verticalAlign: "text-bottom",
                              }}
                            />
                          )}
                        </div>

                        {/* Comment field */}
                        <div style={{ fontSize: 10, color: COLORS.muted, marginBottom: 5 }}>
                          Why this correction?{" "}
                          <span style={{ color: COLORS.muted, fontStyle: "italic" }}>(optional — helps train future plans)</span>
                        </div>
                        <div
                          style={{
                            background: COLORS.surface2,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: 6,
                            padding: "7px 10px",
                            fontSize: 11,
                            color: COLORS.body,
                            minHeight: 32,
                            lineHeight: 1.5,
                            marginBottom: 12,
                            fontFamily: FONT.sans,
                          }}
                        >
                          {commText || <span style={{ color: COLORS.muted }}>Optional context…</span>}
                          {commCursor && (
                            <span
                              style={{
                                display: "inline-block",
                                width: 2,
                                height: "1em",
                                background: COLORS.muted,
                                marginLeft: 1,
                                verticalAlign: "text-bottom",
                              }}
                            />
                          )}
                        </div>

                        {/* Buttons */}
                        <div style={{ display: "flex", gap: 8 }}>
                          <div
                            style={{
                              border: `1px solid ${COLORS.border}`,
                              borderRadius: 6,
                              padding: "6px 12px",
                              fontSize: 11,
                              color: COLORS.muted,
                            }}
                          >
                            Cancel
                          </div>
                          <div
                            style={{
                              background: COLORS.accent,
                              color: "#fff",
                              borderRadius: 6,
                              padding: "6px 16px",
                              fontSize: 11,
                              fontWeight: 600,
                              boxShadow: "0 2px 6px rgba(29,78,216,0.35)",
                            }}
                          >
                            Save Correction
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right panel */}
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: COLORS.muted,
                fontSize: 12,
                textAlign: "center",
                padding: 24,
              }}
            >
              <div>
                <div style={{ fontSize: 28, marginBottom: 8 }}>🧬</div>
                <div style={{ fontWeight: 600, color: COLORS.ink, marginBottom: 4 }}>Expert corrections</div>
                <div style={{ fontSize: 11, lineHeight: 1.5 }}>
                  Your edits are vector-embedded and stored.
                  <br />
                  Future similar experiments automatically
                  <br />
                  get your corrections injected into the prompt.
                </div>
              </div>
            </div>
          </div>

          {/* Cursor */}
          <Cursor x={cursorX} y={cursorY} clicking={clicking} />

          {/* Toast notification */}
          {frame >= 233 && (
            <div
              style={{
                position: "absolute",
                bottom: 20,
                right: 20 - toastX,
                opacity: toastOp,
                background: "#f0fdf4",
                border: `1.5px solid ${COLORS.success}`,
                borderRadius: 10,
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                zIndex: 50,
              }}
            >
              <span style={{ fontSize: 16 }}>✅</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.success }}>
                  Correction saved
                </div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>
                  will improve future plans
                </div>
              </div>
            </div>
          )}
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
