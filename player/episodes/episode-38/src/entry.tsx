import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001DataAnchor from "./chapters/01-a001/A001DataAnchor";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002LabelBoundary from "./chapters/02-a002/A002LabelBoundary";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003CarrierAnchor from "./chapters/03-a003/A003CarrierAnchor";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004CarrierUsage from "./chapters/04-a004/A004CarrierUsage";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005ModuleFunctions from "./chapters/05-a005/A005ModuleFunctions";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006StorageBoundary from "./chapters/06-a006/A006StorageBoundary";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007TerminalDuties from "./chapters/07-a007/A007TerminalDuties";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008ModuleRoster from "./chapters/08-a008/A008ModuleRoster";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009MobileCondition from "./chapters/09-a009/A009MobileCondition";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import A010CarrierChain from "./chapters/10-a010/A010CarrierChain";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";
import A011RoleClose from "./chapters/11-a011/A011RoleClose";
import { narrations as a011Narrations } from "./chapters/11-a011/narrations";

export const id = "episode-38";
export const title = "通信模组与工业互联网终端怎样承载工业 ID";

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
    title: "数据归属从哪来",
    narrations: a001Narrations,
    Component: A001DataAnchor,
  },
  {
    id: "a002",
    title: "标签不是全部答案",
    narrations: a002Narrations,
    Component: A002LabelBoundary,
  },
  {
    id: "a003",
    title: "承接主动载体，不复述定义",
    narrations: a003Narrations,
    Component: A003CarrierAnchor,
  },
  {
    id: "a004",
    title: "承载用法与两个例项",
    narrations: a004Narrations,
    Component: A004CarrierUsage,
  },
  {
    id: "a005",
    title: "模组的功能单元",
    narrations: a005Narrations,
    Component: A005ModuleFunctions,
  },
  {
    id: "a006",
    title: "承载位置与边界",
    narrations: a006Narrations,
    Component: A006StorageBoundary,
  },
  {
    id: "a007",
    title: "终端的现场职责",
    narrations: a007Narrations,
    Component: A007TerminalDuties,
  },
  {
    id: "a008",
    title: "五类模块分工",
    narrations: a008Narrations,
    Component: A008ModuleRoster,
  },
  {
    id: "a009",
    title: "移动与固定的连接条件",
    narrations: a009Narrations,
    Component: A009MobileCondition,
  },
  {
    id: "a010",
    title: "一条承载链",
    narrations: a010Narrations,
    Component: A010CarrierChain,
  },
  {
    id: "a011",
    title: "各管一段的收束",
    narrations: a011Narrations,
    Component: A011RoleClose,
  },
];
