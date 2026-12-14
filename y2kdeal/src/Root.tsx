import React from "react";
import { Composition } from "remotion";
import { Y2KDealTemplate, TemplateProps, totalFrames } from "./Template";
import { DEAL1_SCENES } from "./scripts/deal1";
import { MemeY2K, MemeY2KProps, specFrames } from "./MemeY2K";
import { vd06, vd06Review } from "./memeSpecs/vd06";

const FPS = 30;
const make = (id: string, props: TemplateProps) => (
  <Composition
    id={id}
    component={Y2KDealTemplate}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={totalFrames(props.scenes, FPS)}
    defaultProps={props}
    calculateMetadata={({ props: p }) => ({ durationInFrames: totalFrames(p.scenes, FPS) })}
  />
);

const makeMeme = (id: string, props: MemeY2KProps) => (
  <Composition
    id={id}
    component={MemeY2K}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={specFrames(props.spec, FPS)}
    defaultProps={props}
    calculateMetadata={({ props: p }) => ({ durationInFrames: specFrames(p.spec, FPS) })}
  />
);

export const Root: React.FC = () => (
  <>
    {make("DEAL1-SanDeal", { code: "DEAL1", stamp: "'26 12 14", scenes: DEAL1_SCENES })}
    {makeMeme("VD06-MemeY2K", { code: "VD06", stamp: "'26 12 14", spec: vd06 })}
    {makeMeme("VD06-MemeY2K-Review", { code: "VD06", stamp: "'26 12 14", spec: vd06Review })}
  </>
);
