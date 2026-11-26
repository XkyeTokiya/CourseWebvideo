import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import AccessQuestion from "./chapters/01-a001/AccessQuestion";
import { narrations as accessQuestionNarrations } from "./chapters/01-a001/narrations";
import LayerBoundaries from "./chapters/02-a002/LayerBoundaries";
import { narrations as layerBoundariesNarrations } from "./chapters/02-a002/narrations";
import UplinkRequest from "./chapters/03-a003/UplinkRequest";
import { narrations as uplinkRequestNarrations } from "./chapters/03-a003/narrations";
import PrefixHanddown from "./chapters/04-a004/PrefixHanddown";
import { narrations as prefixHanddownNarrations } from "./chapters/04-a004/narrations";
import PairReading from "./chapters/05-a005/PairReading";
import { narrations as pairReadingNarrations } from "./chapters/05-a005/narrations";
import ForkPaths from "./chapters/06-a006/ForkPaths";
import { narrations as forkPathsNarrations } from "./chapters/06-a006/narrations";
import ResponsibilityCards from "./chapters/07-a007/ResponsibilityCards";
import { narrations as responsibilityCardsNarrations } from "./chapters/07-a007/narrations";
import MechanismThesis from "./chapters/08-a008/MechanismThesis";
import { narrations as mechanismThesisNarrations } from "./chapters/08-a008/narrations";
import CoreThesis from "./chapters/09-a009/CoreThesis";
import { narrations as coreThesisNarrations } from "./chapters/09-a009/narrations";

export const id = "episode-30";
export const title = "标识业务管理系统";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    stepDurationsMs: [15000],
    Component: Cover,
  },
  {
    id: "a001",
    title: "接入问题：前缀归谁",
    narrations: accessQuestionNarrations,
    Component: AccessQuestion,
  },
  {
    id: "a002",
    title: "三层管理边界",
    narrations: layerBoundariesNarrations,
    Component: LayerBoundaries,
  },
  {
    id: "a003",
    title: "上行：SNMS 找 BMS",
    narrations: uplinkRequestNarrations,
    Component: UplinkRequest,
  },
  {
    id: "a004",
    title: "下行：企业前缀与层级归属",
    narrations: prefixHanddownNarrations,
    Component: PrefixHanddown,
  },
  {
    id: "a005",
    title: "三级系统的两两交互",
    narrations: pairReadingNarrations,
    Component: PairReading,
  },
  {
    id: "a006",
    title: "拿到前缀之后的两条路径",
    narrations: forkPathsNarrations,
    Component: ForkPaths,
  },
  {
    id: "a007",
    title: "托管与自建：数据谁管",
    narrations: responsibilityCardsNarrations,
    Component: ResponsibilityCards,
  },
  {
    id: "a008",
    title: "机制收拢：资源与责任",
    narrations: mechanismThesisNarrations,
    Component: MechanismThesis,
  },
  {
    id: "a009",
    title: "核心判断：前缀不等于数据管理",
    narrations: coreThesisNarrations,
    Component: CoreThesis,
  },
];
