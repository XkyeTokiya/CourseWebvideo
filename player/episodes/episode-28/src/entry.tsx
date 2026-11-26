import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001Chapter from "./chapters/01-a001/A001Chapter";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import A002Chapter from "./chapters/02-a002/A002Chapter";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import A003Chapter from "./chapters/03-a003/A003Chapter";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import A004Chapter from "./chapters/04-a004/A004Chapter";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import A005Chapter from "./chapters/05-a005/A005Chapter";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import A006Chapter from "./chapters/06-a006/A006Chapter";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import A007Chapter from "./chapters/07-a007/A007Chapter";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import A008Chapter from "./chapters/08-a008/A008Chapter";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import A009Chapter from "./chapters/09-a009/A009Chapter";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";

export const id = "episode-28";
export const title = "顶级节点与企业节点";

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
    title: "设备流转与两端分工",
    narrations: a001Narrations,
    Component: A001Chapter,
  },
  {
    id: "a002",
    title: "体系为什么分层",
    narrations: a002Narrations,
    Component: A002Chapter,
  },
  {
    id: "a003",
    title: "国家顶级节点的职责边界",
    narrations: a003Narrations,
    Component: A003Chapter,
  },
  {
    id: "a004",
    title: "三类系统对应三条能力线",
    narrations: a004Narrations,
    Component: A004Chapter,
  },
  {
    id: "a005",
    title: "企业节点：接入边界与合规",
    narrations: a005Narrations,
    Component: A005Chapter,
  },
  {
    id: "a006",
    title: "基础功能与可配置空间",
    narrations: a006Narrations,
    Component: A006Chapter,
  },
  {
    id: "a007",
    title: "两端在完整链条上的位置",
    narrations: a007Narrations,
    Component: A007Chapter,
  },
  {
    id: "a008",
    title: "角色分工，不是实时清单",
    narrations: a008Narrations,
    Component: A008Chapter,
  },
  {
    id: "a009",
    title: "两端分工与分层协作",
    narrations: a009Narrations,
    Component: A009Chapter,
  },
];
