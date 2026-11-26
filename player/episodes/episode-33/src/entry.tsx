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

export const id = "episode-33";
export const title = "一维码与二维码：容量、识读和工业场景怎么取舍";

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
];
