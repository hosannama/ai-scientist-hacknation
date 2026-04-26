import { COLORS, FONT } from "../constants";
import { Logo } from "./Logo";

export const NavBar = ({ crumbs = [], corrections = 0 }) => (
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
    }}
  >
    <Logo size={22} />
    <span style={{ fontFamily: FONT.sans, fontWeight: 700, fontSize: 15, color: COLORS.ink }}>
      LabProcure
    </span>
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

    {crumbs.length > 0 && (
      <>
        <span style={{ color: COLORS.border, fontSize: 16, margin: "0 4px" }}>›</span>
        {crumbs.map((c, i) => (
          <span key={i} style={{ fontFamily: FONT.sans, fontSize: 13, color: COLORS.muted }}>
            {c}
          </span>
        ))}
      </>
    )}

    {corrections > 0 && (
      <span
        style={{
          marginLeft: "auto",
          background: COLORS.accent,
          color: "#fff",
          borderRadius: 99,
          padding: "2px 9px",
          fontSize: 11,
          fontFamily: FONT.sans,
          fontWeight: 600,
        }}
      >
        {corrections} correction{corrections !== 1 ? "s" : ""} saved
      </span>
    )}
  </div>
);
