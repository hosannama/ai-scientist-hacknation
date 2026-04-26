import { useEffect, useState } from "react";
import { Series, continueRender, delayRender, staticFile } from "remotion";

import { HookScene } from "./scenes/HookScene";
import { LandingScene } from "./scenes/LandingScene";
import { QCScene } from "./scenes/QCScene";
import { GenerationScene } from "./scenes/GenerationScene";
import { ProtocolScene } from "./scenes/ProtocolScene";
import { BudgetScene } from "./scenes/BudgetScene";
import { MaterialsScene } from "./scenes/MaterialsScene";
import { TimelineScene } from "./scenes/TimelineScene";
import { ValidationScene } from "./scenes/ValidationScene";
import { InlineEditScene } from "./scenes/InlineEditScene";
import { CTAScene } from "./scenes/CTAScene";

// Scene durations (frames @ 30fps):
//  Hook       120  (4s)
//  Landing    180  (6s)
//  QC         150  (5s)
//  Generation 150  (5s)
//  Protocol   180  (6s)
//  Budget     150  (5s)
//  Materials  180  (6s)
//  Timeline   120  (4s)
//  Validation 120  (4s)
//  InlineEdit 240  (8s)
//  CTA        210  (7s)
// Total:     1800  (60s)

export const DemoVideo = () => {
  const [handle] = useState(() => delayRender("Loading fonts"));

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = staticFile("fonts.css");
    link.onload = () => continueRender(handle);
    link.onerror = () => continueRender(handle);
    document.head.appendChild(link);
  }, [handle]);

  return (
    <Series>
      <Series.Sequence durationInFrames={120}>
        <HookScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <LandingScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={150}>
        <QCScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={150}>
        <GenerationScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <ProtocolScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={150}>
        <BudgetScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={180}>
        <MaterialsScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={120}>
        <TimelineScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={120}>
        <ValidationScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={240}>
        <InlineEditScene />
      </Series.Sequence>

      <Series.Sequence durationInFrames={210}>
        <CTAScene />
      </Series.Sequence>
    </Series>
  );
};
