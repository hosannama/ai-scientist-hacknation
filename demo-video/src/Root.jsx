import { Composition } from "remotion";
import { DemoVideo } from "./DemoVideo";
import { LogoComp } from "./LogoComp";

export const Root = () => (
  <>
    <Composition
      id="DemoVideo"
      component={DemoVideo}
      durationInFrames={1800}
      fps={30}
      width={1280}
      height={720}
    />
    <Composition
      id="LogoIcon"
      component={LogoComp}
      durationInFrames={1}
      fps={30}
      width={512}
      height={512}
      defaultProps={{ variant: "icon" }}
    />
    <Composition
      id="LogoLockup"
      component={LogoComp}
      durationInFrames={1}
      fps={30}
      width={1200}
      height={320}
      defaultProps={{ variant: "lockup" }}
    />
    <Composition
      id="LogoDark"
      component={LogoComp}
      durationInFrames={1}
      fps={30}
      width={1200}
      height={320}
      defaultProps={{ variant: "dark" }}
    />
  </>
);
