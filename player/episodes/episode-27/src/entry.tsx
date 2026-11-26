import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import TemplateDebug from "./chapters/01-a001/TemplateDebug";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import FourStandard from "./chapters/02-a002/FourStandard";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import ToolPosition from "./chapters/03-a003/ToolPosition";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import AuthBoundary from "./chapters/04-a004/AuthBoundary";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import LocateInterface from "./chapters/05-a005/LocateInterface";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import TokenIdentity from "./chapters/06-a006/TokenIdentity";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import HeaderDuties from "./chapters/07-a007/HeaderDuties";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import SchemaSource from "./chapters/08-a008/SchemaSource";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import StaticCheck from "./chapters/09-a009/StaticCheck";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import ResponseCheck from "./chapters/10-a010/ResponseCheck";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";
import EvidenceKeep from "./chapters/11-a011/EvidenceKeep";
import { narrations as a011Narrations } from "./chapters/11-a011/narrations";
import EpisodeRecap from "./chapters/12-a012/EpisodeRecap";
import { narrations as a012Narrations } from "./chapters/12-a012/narrations";

export const id = "episode-27";
export const title = "用 Apifox 调试标识数据模板接口";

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
    title: "用 Apifox 调试标识数据模板接口",
    narrations: a001Narrations,
    Component: TemplateDebug,
  },
  {
    id: "a002",
    title: "一次调试算完成的四件事",
    narrations: a002Narrations,
    Component: FourStandard,
  },
  {
    id: "a003",
    title: "工具的定位",
    narrations: a003Narrations,
    Component: ToolPosition,
  },
  {
    id: "a004",
    title: "先把边界划清楚",
    narrations: a004Narrations,
    Component: AuthBoundary,
  },
  {
    id: "a005",
    title: "定位接口，选调试模式",
    narrations: a005Narrations,
    Component: LocateInterface,
  },
  {
    id: "a006",
    title: "先处理身份：Token",
    narrations: a006Narrations,
    Component: TokenIdentity,
  },
  {
    id: "a007",
    title: "两个请求头，各管各的",
    narrations: a007Narrations,
    Component: HeaderDuties,
  },
  {
    id: "a008",
    title: "请求数据：唯一来源是 schema",
    narrations: a008Narrations,
    Component: SchemaSource,
  },
  {
    id: "a009",
    title: "发送前的静态检查",
    narrations: a009Narrations,
    Component: StaticCheck,
  },
  {
    id: "a010",
    title: "发送之后：按文档解释响应",
    narrations: a010Narrations,
    Component: ResponseCheck,
  },
  {
    id: "a011",
    title: "把证据留下来",
    narrations: a011Narrations,
    Component: EvidenceKeep,
  },
  {
    id: "a012",
    title: "本期总结：检查链与依据",
    narrations: a012Narrations,
    Component: EpisodeRecap,
  },
];
