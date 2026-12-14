import React from "react";
import { Composition } from "remotion";
import { Y2KDealTemplate, TemplateProps, totalFrames } from "./Template";
import { DEAL1_SCENES } from "./scripts/deal1";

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

export const Root: React.FC = () => (
  <>{make("DEAL1-SanDeal", { code: "DEAL1", stamp: "'26 12 14", scenes: DEAL1_SCENES })}</>
);
