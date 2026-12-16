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
import A010Chapter from "./chapters/10-a010/A010Chapter";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";
import A011Chapter from "./chapters/11-a011/A011Chapter";
import { narrations as a011Narrations } from "./chapters/11-a011/narrations";
import A012Chapter from "./chapters/12-a012/A012Chapter";
import { narrations as a012Narrations } from "./chapters/12-a012/narrations";
import A013Chapter from "./chapters/13-a013/A013Chapter";
import { narrations as a013Narrations } from "./chapters/13-a013/narrations";
import A014Chapter from "./chapters/14-a014/A014Chapter";
import { narrations as a014Narrations } from "./chapters/14-a014/narrations";
import A015Chapter from "./chapters/15-a015/A015Chapter";
import { narrations as a015Narrations } from "./chapters/15-a015/narrations";

export const id = "episode-43";
export const title = "二级节点建设：组织与部署";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: Cover,
  },
  {
    id: "a001",
    title: "先拍板的两件事",
    narrations: a001Narrations,
    Component: A001Chapter,
  },
  {
    id: "a002",
    title: "行业自己的服务节点",
    narrations: a002Narrations,
    Component: A002Chapter,
  },
  {
    id: "a003",
    title: "建设模式：组织与协调",
    narrations: a003Narrations,
    Component: A003Chapter,
  },
  {
    id: "a004",
    title: "单企业牵头：龙头条件",
    narrations: a004Narrations,
    Component: A004Chapter,
  },
  {
    id: "a005",
    title: "多企业协作：联合体与第三方",
    narrations: a005Narrations,
    Component: A005Chapter,
  },
  {
    id: "a006",
    title: "责任主体：时点口径",
    narrations: a006Narrations,
    Component: A006Chapter,
  },
  {
    id: "a007",
    title: "部署模式：资源与支撑",
    narrations: a007Narrations,
    Component: A007Chapter,
  },
  {
    id: "a008",
    title: "自建部署：资源与机房",
    narrations: a008Narrations,
    Component: A008Chapter,
  },
  {
    id: "a009",
    title: "委托部署：分工与责任",
    narrations: a009Narrations,
    Component: A009Chapter,
  },
  {
    id: "a010",
    title: "共同条件：分界与选择",
    narrations: a010Narrations,
    Component: A010Chapter,
  },
  {
    id: "a011",
    title: "四个判断问题",
    narrations: a011Narrations,
    Component: A011Chapter,
  },
  {
    id: "a012",
    title: "组合顺序",
    narrations: a012Narrations,
    Component: A012Chapter,
  },
  {
    id: "a013",
    title: "两条轴线：分工与不可合并",
    narrations: a013Narrations,
    Component: A013Chapter,
  },
  {
    id: "a014",
    title: "总结：两件事的回答",
    narrations: a014Narrations,
    Component: A014Chapter,
  },
  {
    id: "a015",
    title: "共同规律：牵头者与支撑能力",
    narrations: a015Narrations,
    Component: A015Chapter,
  },
];
