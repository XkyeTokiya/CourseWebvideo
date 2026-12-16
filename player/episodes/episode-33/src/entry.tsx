import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001ReceivingStation from "./chapters/01-a001/A001ReceivingStation";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002PassiveEntry from "./chapters/02-a002/A002PassiveEntry";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003SharedBoundary from "./chapters/03-a003/A003SharedBoundary";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004BarcodeDirection from "./chapters/04-a004/A004BarcodeDirection";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005BarcodeLimits from "./chapters/05-a005/A005BarcodeLimits";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006BarcodeStructures from "./chapters/06-a006/A006BarcodeStructures";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007CapacityRelativity from "./chapters/07-a007/A007CapacityRelativity";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008CapacityBoundary from "./chapters/08-a008/A008CapacityBoundary";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009ReadingModes from "./chapters/09-a009/A009ReadingModes";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import A010StabilityConditions from "./chapters/10-a010/A010StabilityConditions";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";
import A011IndustrialTasks from "./chapters/11-a011/A011IndustrialTasks";
import { narrations as a011Narrations } from "./chapters/11-a011/narrations";
import A012CriterionBoundary from "./chapters/12-a012/A012CriterionBoundary";
import { narrations as a012Narrations } from "./chapters/12-a012/narrations";
import A013SelectionPath from "./chapters/13-a013/A013SelectionPath";
import { narrations as a013Narrations } from "./chapters/13-a013/narrations";
import A014ReceivingCallback from "./chapters/14-a014/A014ReceivingCallback";
import { narrations as a014Narrations } from "./chapters/14-a014/narrations";
import A015ChoiceEndpoint from "./chapters/15-a015/A015ChoiceEndpoint";
import { narrations as a015Narrations } from "./chapters/15-a015/narrations";

export const id = "episode-33";
export const title = "一维码与二维码：容量、识读和工业场景怎么取舍";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: Cover,
  },
  {
    id: "a001",
    title: "收货工位：同一件货，两种候选",
    narrations: a001Narrations,
    Component: A001ReceivingStation,
  },
  {
    id: "a002",
    title: "被动入口：共同前提",
    narrations: a002Narrations,
    Component: A002PassiveEntry,
  },
  {
    id: "a003",
    title: "两类码共享的边界",
    narrations: a003Narrations,
    Component: A003SharedBoundary,
  },
  {
    id: "a004",
    title: "一维码的单向结构",
    narrations: a004Narrations,
    Component: A004BarcodeDirection,
  },
  {
    id: "a005",
    title: "一维码的局限与适用",
    narrations: a005Narrations,
    Component: A005BarcodeLimits,
  },
  {
    id: "a006",
    title: "二维码结构与相对容量",
    narrations: a006Narrations,
    Component: A006BarcodeStructures,
  },
  {
    id: "a007",
    title: "容量比较的相对性",
    narrations: a007Narrations,
    Component: A007CapacityRelativity,
  },
  {
    id: "a008",
    title: "容量高不等于数据仓库",
    narrations: a008Narrations,
    Component: A008CapacityBoundary,
  },
  {
    id: "a009",
    title: "识读动作与多码条件",
    narrations: a009Narrations,
    Component: A009ReadingModes,
  },
  {
    id: "a010",
    title: "现场条件与识读稳定性",
    narrations: a010Narrations,
    Component: A010StabilityConditions,
  },
  {
    id: "a011",
    title: "四类工业任务映射",
    narrations: a011Narrations,
    Component: A011IndustrialTasks,
  },
  {
    id: "a012",
    title: "判断依据与系统边界",
    narrations: a012Narrations,
    Component: A012CriterionBoundary,
  },
  {
    id: "a013",
    title: "四步初选路径",
    narrations: a013Narrations,
    Component: A013SelectionPath,
  },
  {
    id: "a014",
    title: "收货情境回扣",
    narrations: a014Narrations,
    Component: A014ReceivingCallback,
  },
  {
    id: "a015",
    title: "收束与选择终点",
    narrations: a015Narrations,
    Component: A015ChoiceEndpoint,
  },
];
