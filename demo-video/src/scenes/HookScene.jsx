import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, fi } from "../constants";

export const HookScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOpacity = Math.min(
    fi(frame, 0, 8),
    fi(frame, durationInFrames - 8, 8, 1, 0)
  );

  const line1Op = fi(frame, 5, 18);
  const line1Y = fi(frame, 5, 18, 28, 0);

  const line2Op = fi(frame, 22, 18);
  const line2Y = fi(frame, 22, 18, 28, 0);

  const line3Op = fi(frame, 40, 18);
  const line3Y = fi(frame, 40, 18, 28, 0);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        background: "linear-gradient(145deg, #060c1a 0%, #0f172a 55%, #1e1b4b 100%)",
      }}
    >
      {/* Dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Accent glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 600px 300px at 50% 55%, rgba(29,78,216,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 100px",
          gap: 0,
        }}
      >
        <div
          style={{
            opacity: line1Op,
            transform: `translateY(${line1Y}px)`,
            fontFamily: FONT.sans,
            fontSize: 48,
            fontWeight: 400,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.35,
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          Are you still spending
        </div>

        <div
          style={{
            opacity: line2Op,
            transform: `translateY(${line2Y}px)`,
            fontFamily: FONT.sans,
            fontSize: 66,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.15,
            textAlign: "center",
            marginBottom: 4,
            letterSpacing: "-1px",
          }}
        >
          <span style={{ color: "#60a5fa" }}>days</span> designing protocols
        </div>

        <div
          style={{
            opacity: line3Op,
            transform: `translateY(${line3Y}px)`,
            fontFamily: FONT.sans,
            fontSize: 48,
            fontWeight: 400,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.35,
            textAlign: "center",
          }}
        >
          and sourcing lab materials?
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
