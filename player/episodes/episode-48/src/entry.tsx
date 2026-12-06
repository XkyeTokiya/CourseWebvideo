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
import A009 from "./chapters/09-a009/A009";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import A010 from "./chapters/10-a010/A010";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";
import A011 from "./chapters/11-a011/A011";
import { narrations as a011Narrations } from "./chapters/11-a011/narrations";
import A012 from "./chapters/12-a012/A012";
import { narrations as a012Narrations } from "./chapters/12-a012/narrations";

export const id = "episode-48";
export const title = "企业节点数据管理";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: Cover,
  },
  {
    id: "a001",
    title: "开场与治理问题",
    narrations: a001Narrations,
    Component: A001,
  },
  {
    id: "a002",
    title: "四块管理内容",
    narrations: a002Narrations,
    Component: A002,
  },
  {
    id: "a003",
    title: "身份记录的上行与维护",
    narrations: a003Narrations,
    Component: A003,
  },
  {
    id: "a004",
    title: "业务记录的示例边界",
    narrations: a004Narrations,
    Component: A004,
  },
  {
    id: "a005",
    title: "框架与对象信息",
    narrations: a005Narrations,
    Component: A005,
  },
  {
    id: "a006",
    title: "六类同步总则",
    narrations: a006Narrations,
    Component: A006,
  },
  {
    id: "a007",
    title: "注册与统计两类上行",
    narrations: a007Narrations,
    Component: A007,
  },
  {
    id: "a008",
    title: "框架与属性的路径",
    narrations: a008Narrations,
    Component: A008,
  },
  {
    id: "a009",
    title: "状态反馈与业务记录",
    narrations: a009Narrations,
    Component: A009,
  },
  {
    id: "a010",
    title: "边界三条",
    narrations: a010Narrations,
    Component: A010,
  },
  {
    id: "a011",
    title: "四问自查",
    narrations: a011Narrations,
    Component: A011,
  },
  {
    id: "a012",
    title: "回到商品收束",
    narrations: a012Narrations,
    Component: A012,
  },
];
