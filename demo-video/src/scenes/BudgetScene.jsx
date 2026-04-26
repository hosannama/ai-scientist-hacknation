import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, MOCK, fi } from "../constants";
import { BrowserChrome } from "../components/BrowserChrome";
import { NavBar } from "../components/NavBar";
import { DonutChart } from "../components/DonutChart";

const StatCard = ({ label, value, sub, accent }) => (
  <div
    style={{
      background: COLORS.surface,
      border: `1px solid ${accent ? COLORS.accent : COLORS.border}`,
      borderRadius: 8,
      padding: "12px 16px",
      flex: 1,
    }}
  >
    <div style={{ fontFamily: FONT.sans, fontSize: 11, color: COLORS.muted, marginBottom: 4 }}>{label}</div>
    <div
      style={{
        fontFamily: FONT.sans,
        fontSize: 20,
        fontWeight: 700,
        color: accent ? COLORS.accent : COLORS.ink,
      }}
    >
      {value}
    </div>
    {sub && <div style={{ fontFamily: FONT.sans, fontSize: 10, color: COLORS.muted, marginTop: 2 }}>{sub}</div>}
  </div>
);

export const BudgetScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 10), fi(frame, durationInFrames - 8, 8, 1, 0));

  const headerOp = fi(frame, 5, 15);
  const cardsOp = fi(frame, 10, 18);
  const chartOp = fi(frame, 20, 20);
  const itemsOp = fi(frame, 30, 20);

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
                  fontWeight: tab === "Budget" ? 600 : 400,
                  color: tab === "Budget" ? COLORS.accent : COLORS.muted,
                  borderBottom: tab === "Budget" ? `2px solid ${COLORS.accent}` : "2px solid transparent",
                }}
              >
                {tab}
              </div>
            ))}
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px" }}>
            {/* Stat cards */}
            <div
              style={{
                opacity: cardsOp,
                display: "flex",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <StatCard label="Total Budget" value="$1,450" accent />
              <StatCard label="Line Items" value="4" />
              <StatCard label="Largest Cost" value="Reagents" sub="39% of total" />
            </div>

            {/* Chart + items */}
            <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
              {/* Donut */}
              <div
                style={{
                  opacity: chartOp,
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: 10,
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  flexShrink: 0,
                }}
              >
                <DonutChart items={MOCK.budget.items} frame={frame} animStart={20} animDuration={50} />
                {/* Legend */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
                  {MOCK.budget.items.map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: item.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 11, color: COLORS.body, flex: 1 }}>{item.label}</span>
                      <span style={{ fontSize: 11, fontFamily: FONT.mono, color: COLORS.muted }}>{item.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Line items */}
              <div
                style={{
                  opacity: itemsOp,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {MOCK.budget.items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      background: COLORS.surface,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 8,
                      padding: "12px 16px",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.ink }}>{item.label}</span>
                      <span style={{ fontSize: 13, fontFamily: FONT.mono, color: COLORS.ink, fontWeight: 600 }}>
                        ${item.value.toLocaleString()}
                      </span>
                    </div>
                    {/* Progress bar */}
                    <div style={{ height: 5, background: COLORS.surface2, borderRadius: 99, overflow: "hidden" }}>
                      <div
                        style={{
                          height: "100%",
                          width: `${item.pct * fi(frame, 30, 30)}%`,
                          background: item.color,
                          borderRadius: 99,
                        }}
                      />
                    </div>
                    <div style={{ marginTop: 4, fontSize: 10, color: COLORS.muted, fontFamily: FONT.mono }}>
                      {item.pct}% of total
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BrowserChrome>
    </AbsoluteFill>
  );
};
