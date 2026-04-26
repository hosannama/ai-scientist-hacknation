import { interpolate } from "remotion";
import { COLORS, FONT } from "../constants";

const R = 68;
const C = 2 * Math.PI * R;

export const DonutChart = ({ items, frame, animStart = 0, animDuration = 45 }) => {
  const progress = interpolate(frame, [animStart, animStart + animDuration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const total = items.reduce((s, i) => s + i.value, 0);
  let cum = 0;
  const segments = items.map((item) => {
    const frac = item.value / total;
    const dashLen = frac * C * progress;
    const offset = -(cum * C * progress);
    cum += frac;
    return { ...item, dashLen, offset };
  });

  return (
    <svg viewBox="0 0 180 180" width={180} height={180}>
      {/* Track */}
      <circle cx={90} cy={90} r={R} fill="none" stroke={COLORS.surface2} strokeWidth={28} />
      {segments.map((seg, i) => (
        <circle
          key={i}
          cx={90}
          cy={90}
          r={R}
          fill="none"
          stroke={seg.color}
          strokeWidth={28}
          strokeLinecap="butt"
          strokeDasharray={`${seg.dashLen} ${C - seg.dashLen}`}
          strokeDashoffset={seg.offset}
          transform="rotate(-90 90 90)"
        />
      ))}
      {/* Center label */}
      <text
        x={90}
        y={85}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill={COLORS.ink}
        fontFamily={FONT.sans}
      >
        $1,450
      </text>
      <text
        x={90}
        y={101}
        textAnchor="middle"
        fontSize={10}
        fill={COLORS.muted}
        fontFamily={FONT.sans}
      >
        Total Budget
      </text>
    </svg>
  );
};
