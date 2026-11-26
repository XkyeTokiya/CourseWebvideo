import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001ApplyQuestions from "./chapters/01-a001/A001ApplyQuestions";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002ChannelPrerequisite from "./chapters/02-a002/A002ChannelPrerequisite";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003ThreeInfoCategories from "./chapters/03-a003/A003ThreeInfoCategories";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004Consistency from "./chapters/04-a004/A004Consistency";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005ValidationStations from "./chapters/05-a005/A005ValidationStations";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006ChecklistGate from "./chapters/06-a006/A006ChecklistGate";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007SubmitApprove from "./chapters/07-a007/A007SubmitApprove";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008SixStepChain from "./chapters/08-a008/A008SixStepChain";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009AfterApproval from "./chapters/09-a009/A009AfterApproval";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";

export const id = "episode-51";
export const title = "企业前缀申请：从准备信息到完成校验";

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
    title: "申请前的三个问题",
    narrations: a001Narrations,
    Component: A001ApplyQuestions,
  },
  {
    id: "a002",
    title: "渠道方向与账号前置",
    narrations: a002Narrations,
    Component: A002ChannelPrerequisite,
  },
  {
    id: "a003",
    title: "信息分三类整理",
    narrations: a003Narrations,
    Component: A003ThreeInfoCategories,
  },
  {
    id: "a004",
    title: "三类信息的一致性",
    narrations: a004Narrations,
    Component: A004Consistency,
  },
  {
    id: "a005",
    title: "校验的三个重点",
    narrations: a005Narrations,
    Component: A005ValidationStations,
  },
  {
    id: "a006",
    title: "提交前核对清单",
    narrations: a006Narrations,
    Component: A006ChecklistGate,
  },
  {
    id: "a007",
    title: "提交与审核通过",
    narrations: a007Narrations,
    Component: A007SubmitApprove,
  },
  {
    id: "a008",
    title: "六段流程总览",
    narrations: a008Narrations,
    Component: A008SixStepChain,
  },
  {
    id: "a009",
    title: "审核通过之后",
    narrations: a009Narrations,
    Component: A009AfterApproval,
  },
];
