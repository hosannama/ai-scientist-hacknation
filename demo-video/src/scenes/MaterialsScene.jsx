import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";

const SupplierBadge = ({ name }) => (
  <span
    style={{
      fontSize: 10,
      background: COLORS.accentLight,
      color: COLORS.accent,
      border: `1px solid rgba(29,78,216,0.2)`,
      borderRadius: 4,
      padding: "2px 6px",
      fontFamily: FONT.mono,
      fontWeight: 600,
    }}
  >
    {name}
  </span>
);

export const MaterialsScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  const headerOp = fi(frame, 5, 15);

  // Show email modal after frame 110
  const showModal = frame >= 110;
  const modalOp = fi(frame, 110, 15);
  const modalScale = fi(frame, 110, 15, 0.92, 1);

  // Show sent confirmation after frame 155
  const showSent = frame >= 155;
  const sentOp = fi(frame, 155, 12);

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
                  fontWeight: tab === "Materials" ? 600 : 400,
                  color: tab === "Materials" ? COLORS.accent : COLORS.muted,
                  borderBottom: tab === "Materials" ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                }}
              >
                {tab}
              </div>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
            {/* Materials grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginBottom: 16,
              }}
            >
              {MOCK.materials.map((mat, i) => {
                const cardOp = fi(frame, 8 + i * 10, 15);
                return (
                  <div
                    key={i}
                    style={{
                      opacity: cardOp,
                      background: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 8,
                      padding: "12px 14px",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.ink, marginBottom: 6 }}>
                      {mat.name}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
                      <SupplierBadge name={mat.supplier} />
                      <span style={{ fontFamily: FONT.mono, fontSize: 11, color: COLORS.muted }}>{mat.sku}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: COLORS.body }}>
                      <span>{mat.qty}</span>
                      <span style={{ fontFamily: FONT.mono, fontWeight: 600, color: COLORS.success }}>{mat.price}</span>
                    </div>

                    {/* Alternates */}
                    {mat.alts && mat.alts.length > 0 && (
                      <div
                        style={{
                          marginTop: 8,
                          paddingTop: 8,
                          borderTop: `1px solid ${COLORS.border}`,
                        }}
                      >
                        <div style={{ fontSize: 9, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
                          Compare suppliers
                        </div>
                        {mat.alts.map((alt, ai) => (
                          <div key={ai} style={{ fontSize: 10, color: COLORS.muted, marginBottom: 2, fontFamily: FONT.mono }}>
                            ↳ {alt}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Email CTA card */}
              <div
                style={{
                  opacity: fi(frame, 70, 20),
                  background: COLORS.accentLight,
                  border: `1.5px dashed ${COLORS.accent}`,
                  borderRadius: 8,
                  padding: "14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: 22 }}>📧</span>
                <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.accent, textAlign: "center" }}>
                  Email Suppliers
                </div>
                <div style={{ fontSize: 10, color: COLORS.muted, textAlign: "center", lineHeight: 1.4 }}>
                  AI-draft bulk quote requests to all 4 suppliers instantly
                </div>
                <div
                  style={{
                    background: COLORS.accent,
                    color: "#fff",
                    borderRadius: 6,
                    padding: "6px 14px",
                    fontSize: 11,
                    fontWeight: 600,
                    boxShadow: "0 2px 6px rgba(29,78,216,0.35)",
                  }}
                >
                  Send Emails →
                </div>
              </div>
            </div>
          </div>

          {/* Email modal overlay */}
          {showModal && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(15,23,42,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                opacity: modalOp,
              }}
            >
              <div
                style={{
                  transform: `scale(${modalScale})`,
                  background: COLORS.surface,
                  borderRadius: 12,
                  padding: "24px",
                  width: 420,
                  boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.ink, marginBottom: 4 }}>
                  📧 Draft Quote Requests
                </div>
                <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 16 }}>
                  AI-generated bulk email to 4 suppliers · 7 line items · est. total $422
                </div>

                {/* Recipients */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 10, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
                    Recipients
                  </div>
                  {["orders@sigmaaldrich.com", "reagents@addgene.org", "orders@neb.com", "procurement@thermofisher.com"].map((email, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: 11,
                        fontFamily: FONT.mono,
                        color: COLORS.body,
                        background: COLORS.surface2,
                        borderRadius: 4,
                        padding: "4px 8px",
                        marginBottom: 4,
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span style={{ color: COLORS.success }}>✓</span> {email}
                    </div>
                  ))}
                </div>

                {/* Subject */}
                <div
                  style={{
                    background: COLORS.surface2,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 6,
                    padding: "8px 12px",
                    fontSize: 11,
                    color: COLORS.body,
                    marginBottom: 12,
                    fontFamily: FONT.mono,
                  }}
                >
                  Subject: Quote Request — CRISPR Plant Transformation Materials (Bulk Order)
                </div>

                {/* Body preview */}
                <div
                  style={{
                    background: COLORS.surface2,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 6,
                    padding: "10px 12px",
                    fontSize: 10,
                    color: COLORS.body,
                    marginBottom: 16,
                    lineHeight: 1.5,
                    maxHeight: 72,
                    overflow: "hidden",
                  }}
                >
                  Dear Procurement Team, we are requesting competitive pricing for the following
                  reagents for an Agrobacterium-mediated CRISPR-Cas9 plant transformation project.
                  Please provide unit pricing, lead time, and bulk discount tiers…
                </div>

                {/* Sent confirmation or buttons */}
                {showSent ? (
                  <div
                    style={{
                      opacity: sentOp,
                      background: "#f0fdf4",
                      border: `1px solid ${COLORS.success}`,
                      borderRadius: 8,
                      padding: "12px 16px",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontSize: 18 }}>✅</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.success }}>
                        Emails sent to 4 suppliers
                      </div>
                      <div style={{ fontSize: 11, color: COLORS.muted }}>
                        Replies will be consolidated in your dashboard
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: 8 }}>
                    <div
                      style={{
                        flex: 1,
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: 7,
                        padding: "9px 0",
                        textAlign: "center",
                        fontSize: 12,
                        color: COLORS.muted,
                      }}
                    >
                      Cancel
                    </div>
                    <div
                      style={{
                        flex: 2,
                        background: COLORS.accent,
                        color: "#fff",
                        borderRadius: 7,
                        padding: "9px 0",
                        textAlign: "center",
                        fontSize: 12,
                        fontWeight: 600,
                        boxShadow: "0 2px 8px rgba(29,78,216,0.4)",
                      }}
                    >
                      Send Emails →
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
