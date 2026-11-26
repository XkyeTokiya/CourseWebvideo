import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001 from "./chapters/01-a001/A001";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002 from "./chapters/02-a002/A002";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003 from "./chapters/03-a003/A003";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004 from "./chapters/04-a004/A004";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005 from "./chapters/05-a005/A005";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006 from "./chapters/06-a006/A006";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007 from "./chapters/07-a007/A007";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008 from "./chapters/08-a008/A008";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";

export const id = "episode-39";
export const title = "主动标识如何完成注册与数据上报";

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
    title: "一条流程的开头",
    narrations: a001Narrations,
    Component: A001,
  },
  {
    id: "a002",
    title: "预置材料是什么",
    narrations: a002Narrations,
    Component: A002,
  },
  {
    id: "a003",
    title: "第一次进门",
    narrations: a003Narrations,
    Component: A003,
  },
  {
    id: "a004",
    title: "注册与回写",
    narrations: a004Narrations,
    Component: A004,
  },
  {
    id: "a005",
    title: "注册之后的认证",
    narrations: a005Narrations,
    Component: A005,
  },
  {
    id: "a006",
    title: "前缀能证明什么",
    narrations: a006Narrations,
    Component: A006,
  },
  {
    id: "a007",
    title: "查询从哪里开始",
    narrations: a007Narrations,
    Component: A007,
  },
  {
    id: "a008",
    title: "三个状态",
    narrations: a008Narrations,
    Component: A008,
  },
];
