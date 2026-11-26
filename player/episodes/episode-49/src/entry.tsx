import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001EntryGap from "./chapters/01-a001/A001EntryGap";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002FunctionView from "./chapters/02-a002/A002FunctionView";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003CallGate from "./chapters/03-a003/A003CallGate";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004ModelTrack from "./chapters/04-a004/A004ModelTrack";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005AccessRail from "./chapters/05-a005/A005AccessRail";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006ExampleBands from "./chapters/06-a006/A006ExampleBands";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007ObservationCards from "./chapters/07-a007/A007ObservationCards";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008AccessCheck from "./chapters/08-a008/A008AccessCheck";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009ClosingNotes from "./chapters/09-a009/A009ClosingNotes";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";

export const id = "episode-49";
export const title = "IDHub 标准接口与企业节点能力";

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
    title: "企业节点的三件事",
    narrations: a001Narrations,
    Component: A001EntryGap,
  },
  {
    id: "a002",
    title: "标准接口的观察视角",
    narrations: a002Narrations,
    Component: A002FunctionView,
  },
  {
    id: "a003",
    title: "调用资格",
    narrations: a003Narrations,
    Component: A003CallGate,
  },
  {
    id: "a004",
    title: "标识的数据模型",
    narrations: a004Narrations,
    Component: A004ModelTrack,
  },
  {
    id: "a005",
    title: "权限与文件处理",
    narrations: a005Narrations,
    Component: A005AccessRail,
  },
  {
    id: "a006",
    title: "示例串联",
    narrations: a006Narrations,
    Component: A006ExampleBands,
  },
  {
    id: "a007",
    title: "功能观察点",
    narrations: a007Narrations,
    Component: A007ObservationCards,
  },
  {
    id: "a008",
    title: "接入条件核对",
    narrations: a008Narrations,
    Component: A008AccessCheck,
  },
  {
    id: "a009",
    title: "收束与核对",
    narrations: a009Narrations,
    Component: A009ClosingNotes,
  },
];
