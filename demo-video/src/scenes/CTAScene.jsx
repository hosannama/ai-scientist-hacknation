import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT, COLORS, fi } from "../constants";
import { Logo } from "../components/Logo";

export const CTAScene = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const sceneOp = Math.min(fi(frame, 0, 12), fi(frame, durationInFrames - 10, 10, 1, 0));

  const logoOp = fi(frame, 10, 20);
  const logoScale = fi(frame, 10, 20, 0.8, 1);

  const line1Op = fi(frame, 28, 22);
  const line1Y = fi(frame, 28, 22, 24, 0);

  const line2Op = fi(frame, 44, 22);
  const line2Y = fi(frame, 44, 22, 24, 0);

  const ctaOp = fi(frame, 68, 22);
  const ctaY = fi(frame, 68, 22, 20, 0);
  const ctaScale = ctaOp > 0.98 ? 1 + 0.012 * Math.sin((frame - 90) * 0.12) : ctaOp;

  const taglineOp = fi(frame, 100, 20);

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOp,
        background: "linear-gradient(145deg, #060c1a 0%, #0f172a 55%, #1e1b4b 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 0,
      }}
    >
      {/* Dot grid */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          pointerEvents: "none",
        }}
      />

      {/* Glow */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 700px 350px at 50% 50%, rgba(29,78,216,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Logo + wordmark */}
      <div
        style={{
          opacity: logoOp,
          transform: `scale(${logoScale})`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 40,
        }}
      >
        <Logo size={48} />
        <span
          style={{
            fontFamily: FONT.sans,
            fontSize: 42,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-1px",
          }}
        >
          LabProcure
        </span>
      </div>

      {/* Main copy lines */}
      <div
        style={{
          opacity: line1Op,
          transform: `translateY(${line1Y}px)`,
          fontFamily: FONT.sans,
          fontSize: 38,
          fontWeight: 700,
          color: "rgba(255,255,255,0.9)",
          textAlign: "center",
          lineHeight: 1.25,
          marginBottom: 4,
          letterSpacing: "-0.3px",
        }}
      >
        Stop wasting days on protocols
      </div>

      <div
        style={{
          opacity: line2Op,
          transform: `translateY(${line2Y}px)`,
          fontFamily: FONT.sans,
          fontSize: 38,
          fontWeight: 700,
          color: "rgba(255,255,255,0.9)",
          textAlign: "center",
          lineHeight: 1.25,
          marginBottom: 36,
          letterSpacing: "-0.3px",
        }}
      >
        and procurement.
      </div>

      {/* CTA button */}
      <div
        style={{
          opacity: ctaOp,
          transform: `translateY(${line2Op > 0.98 ? 0 : 20}px) scale(${ctaScale})`,
          background: COLORS.accent,
          color: "#fff",
          borderRadius: 12,
          padding: "16px 40px",
          fontSize: 18,
          fontWeight: 700,
          fontFamily: FONT.sans,
          boxShadow: "0 8px 32px rgba(29,78,216,0.55), 0 0 0 1px rgba(255,255,255,0.1)",
          letterSpacing: "-0.2px",
        }}
      >
        Book a Demo with us Today →
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOp,
          marginTop: 28,
          display: "flex",
          gap: 24,
          alignItems: "center",
        }}
      >
        {[
          "✓ Hypothesis → Plan in 60 seconds",
          "✓ Real catalog numbers & pricing",
          "✓ Expert corrections compound over time",
        ].map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: FONT.sans,
              fontSize: 12,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            {item}
          </span>
        ))}
      </div>

      {/* Bottom badge */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          opacity: taglineOp * 0.6,
          fontFamily: FONT.mono,
          fontSize: 10,
          color: "rgba(255,255,255,0.3)",
        }}
      >
        Hack-Nation × World Bank Youth Summit · Global AI Hackathon 2026
      </div>
    </AbsoluteFill>
  );
};
