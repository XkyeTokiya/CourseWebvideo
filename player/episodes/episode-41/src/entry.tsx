import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001DeviceOnRoad from "./chapters/01-a001/A001DeviceOnRoad";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002ServiceArchitecture from "./chapters/02-a002/A002ServiceArchitecture";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003Sm1RoleEntry from "./chapters/03-a003/A003Sm1RoleEntry";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004DeploymentBoundary from "./chapters/04-a004/A004DeploymentBoundary";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005Sm2Collaboration from "./chapters/05-a005/A005Sm2Collaboration";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006ChainOrder from "./chapters/06-a006/A006ChainOrder";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007BeyondConfidentiality from "./chapters/07-a007/A007BeyondConfidentiality";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008NoRanking from "./chapters/08-a008/A008NoRanking";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009CapabilityNotNode from "./chapters/09-a009/A009CapabilityNotNode";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import A010TwoCapabilities from "./chapters/10-a010/A010TwoCapabilities";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";

export const id = "episode-41";
export const title = "SM1 与 SM2 在主动标识安全中的不同角色";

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
    title: "设备与数据上路",
    narrations: a001Narrations,
    Component: A001DeviceOnRoad,
  },
  {
    id: "a002",
    title: "先放回服务架构",
    narrations: a002Narrations,
    Component: A002ServiceArchitecture,
  },
  {
    id: "a003",
    title: "SM1 的角色入口",
    narrations: a003Narrations,
    Component: A003Sm1RoleEntry,
  },
  {
    id: "a004",
    title: "位置可变，职责不变",
    narrations: a004Narrations,
    Component: A004DeploymentBoundary,
  },
  {
    id: "a005",
    title: "SM2 的协作位置",
    narrations: a005Narrations,
    Component: A005Sm2Collaboration,
  },
  {
    id: "a006",
    title: "先后不是时序",
    narrations: a006Narrations,
    Component: A006ChainOrder,
  },
  {
    id: "a007",
    title: "机密性之外",
    narrations: a007Narrations,
    Component: A007BeyondConfidentiality,
  },
  {
    id: "a008",
    title: "不能排座次",
    narrations: a008Narrations,
    Component: A008NoRanking,
  },
  {
    id: "a009",
    title: "能力不是节点",
    narrations: a009Narrations,
    Component: A009CapabilityNotNode,
  },
  {
    id: "a010",
    title: "两类能力落位",
    narrations: a010Narrations,
    Component: A010TwoCapabilities,
  },
];
