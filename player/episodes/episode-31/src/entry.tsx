import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001Chapter from "./chapters/01-a001/A001";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002Chapter from "./chapters/02-a002/A002";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003Chapter from "./chapters/03-a003/A003";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004Chapter from "./chapters/04-a004/A004";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005Chapter from "./chapters/05-a005/A005";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006Chapter from "./chapters/06-a006/A006";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007Chapter from "./chapters/07-a007/A007";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008Chapter from "./chapters/08-a008/A008";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009Chapter from "./chapters/09-a009/A009";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import A010Chapter from "./chapters/10-a010/A010";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";

export const id = "episode-31";
export const title = "标识递归解析";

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
    title: "一次查询，谁替它跑完全程",
    narrations: a001Narrations,
    Component: A001Chapter,
  },
  {
    id: "a002",
    title: "什么是递归解析",
    narrations: a002Narrations,
    Component: A002Chapter,
  },
  {
    id: "a003",
    title: "沿途的角色与缓存分叉",
    narrations: a003Narrations,
    Component: A003Chapter,
  },
  {
    id: "a004",
    title: "读图：未命中查询的前三步",
    narrations: a004Narrations,
    Component: A004Chapter,
  },
  {
    id: "a005",
    title: "第二次地址指引",
    narrations: a005Narrations,
    Component: A005Chapter,
  },
  {
    id: "a006",
    title: "数据到位与回程",
    narrations: a006Narrations,
    Component: A006Chapter,
  },
  {
    id: "a007",
    title: "递归把客户端解放出来",
    narrations: a007Narrations,
    Component: A007Chapter,
  },
  {
    id: "a008",
    title: "入口各不相同，主线不变",
    narrations: a008Narrations,
    Component: A008Chapter,
  },
  {
    id: "a009",
    title: "三类返回，对照收尾",
    narrations: a009Narrations,
    Component: A009Chapter,
  },
  {
    id: "a010",
    title: "本期总结：谁替它跑完全程",
    narrations: a010Narrations,
    Component: A010Chapter,
  },
];
