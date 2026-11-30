import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import SiteQuestion from "./chapters/01-site-question/SiteQuestion";
import { narrations as siteQuestionNarrations } from "./chapters/01-site-question/narrations";
import BuildStart from "./chapters/02-build-start/BuildStart";
import { narrations as buildStartNarrations } from "./chapters/02-build-start/narrations";
import CapabilityPhase from "./chapters/03-capability-phase/CapabilityPhase";
import { narrations as capabilityPhaseNarrations } from "./chapters/03-capability-phase/narrations";
import PiercePlan from "./chapters/04-pierce-plan/PiercePlan";
import { narrations as piercePlanNarrations } from "./chapters/04-pierce-plan/narrations";
import TargetReading from "./chapters/05-target-reading/TargetReading";
import { narrations as targetReadingNarrations } from "./chapters/05-target-reading/narrations";
import ScaleLayers from "./chapters/06-scale-layers/ScaleLayers";
import { narrations as scaleLayersNarrations } from "./chapters/06-scale-layers/narrations";
import WrapCheck from "./chapters/07-wrap-check/WrapCheck";
import { narrations as wrapCheckNarrations } from "./chapters/07-wrap-check/narrations";

export const id = "episode-07";
export const title = "我国标识解析从建设走向规模化应用";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: Cover,
  },
  {
    id: "site-question",
    title: "现场提问：能解析，还不等于业务在用",
    narrations: siteQuestionNarrations,
    Component: SiteQuestion,
  },
  {
    id: "build-start",
    title: "建设起点：2018，先把基础搭起来",
    narrations: buildStartNarrations,
    Component: BuildStart,
  },
  {
    id: "capability-phase",
    title: "能力增强：2021—2023：能力增强",
    narrations: capabilityPhaseNarrations,
    Component: CapabilityPhase,
  },
  {
    id: "pierce-plan",
    title: "贯通计划：2024—2026：以“贯通”为关键词",
    narrations: piercePlanNarrations,
    Component: PiercePlan,
  },
  {
    id: "target-reading",
    title: "目标读法：目标值，不是完成值",
    narrations: targetReadingNarrations,
    Component: TargetReading,
  },
  {
    id: "scale-layers",
    title: "规模应用的三层变化",
    narrations: scaleLayersNarrations,
    Component: ScaleLayers,
  },
  {
    id: "wrap-check",
    title: "收束：建设不停，应用加深",
    narrations: wrapCheckNarrations,
    Component: WrapCheck,
  },
];
