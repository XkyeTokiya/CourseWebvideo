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
import A013 from "./chapters/13-a013/A013";
import { narrations as a013Narrations } from "./chapters/13-a013/narrations";
import A014 from "./chapters/14-a014/A014";
import { narrations as a014Narrations } from "./chapters/14-a014/narrations";
import A015 from "./chapters/15-a015/A015";
import { narrations as a015Narrations } from "./chapters/15-a015/narrations";

export const id = "episode-42";
export const title = "主动标识行业应用";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: Cover,
  },
  {
    id: "a001",
    title: "载体的能力与适用边界",
    narrations: a001Narrations,
    Component: A001,
  },
  {
    id: "a002",
    title: "选型起点：不问行业，先问对象",
    narrations: a002Narrations,
    Component: A002,
  },
  {
    id: "a003",
    title: "维度一：对象类型",
    narrations: a003Narrations,
    Component: A003,
  },
  {
    id: "a004",
    title: "维度二与维度三：连接需求、数据用途",
    narrations: a004Narrations,
    Component: A004,
  },
  {
    id: "a005",
    title: "三件事放在一起判断",
    narrations: a005Narrations,
    Component: A005,
  },
  {
    id: "a006",
    title: "热力场景：UICC 承载表计与执行部件",
    narrations: a006Narrations,
    Component: A006,
  },
  {
    id: "a007",
    title: "燃气场景：安全芯片与监管链路",
    narrations: a007Narrations,
    Component: A007,
  },
  {
    id: "a008",
    title: "共同逻辑：不是行业标签",
    narrations: a008Narrations,
    Component: A008,
  },
  {
    id: "a009",
    title: "装备制造：从抄表到状态查询",
    narrations: a009Narrations,
    Component: A009,
  },
  {
    id: "a010",
    title: "智能模具：作业实时监测",
    narrations: a010Narrations,
    Component: A010,
  },
  {
    id: "a011",
    title: "数控机床：三类管理目标",
    narrations: a011Narrations,
    Component: A011,
  },
  {
    id: "a012",
    title: "五类场景矩阵",
    narrations: a012Narrations,
    Component: A012,
  },
  {
    id: "a013",
    title: "搭配与动作词不能混用",
    narrations: a013Narrations,
    Component: A013,
  },
  {
    id: "a014",
    title: "三步选择路径",
    narrations: a014Narrations,
    Component: A014,
  },
  {
    id: "a015",
    title: "模块收束：依据是需求",
    narrations: a015Narrations,
    Component: A015,
  },
];
