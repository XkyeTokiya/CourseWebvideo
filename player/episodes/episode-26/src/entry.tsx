import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import RequestOpening from "./chapters/01-a001/RequestOpening";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import InterfaceEntry from "./chapters/02-a002/InterfaceEntry";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import HttpRest from "./chapters/03-a003/HttpRest";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import RequestFour from "./chapters/04-a004/RequestFour";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import RequestResponse from "./chapters/05-a005/RequestResponse";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import HeaderLines from "./chapters/06-a006/HeaderLines";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import TokenBoundary from "./chapters/07-a007/TokenBoundary";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import CheckOrder from "./chapters/08-a008/CheckOrder";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import Recap from "./chapters/09-a009/Recap";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";

export const id = "episode-26";
export const title = "二级节点 OpenAPI：一次请求包含什么";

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
    title: "一次请求包含什么",
    narrations: a001Narrations,
    Component: RequestOpening,
  },
  {
    id: "a002",
    title: "接口：一个共同入口",
    narrations: a002Narrations,
    Component: InterfaceEntry,
  },
  {
    id: "a003",
    title: "HTTP 传输与 REST 约定",
    narrations: a003Narrations,
    Component: HttpRest,
  },
  {
    id: "a004",
    title: "一次请求的四件事",
    narrations: a004Narrations,
    Component: RequestFour,
  },
  {
    id: "a005",
    title: "一次交互：请求与响应",
    narrations: a005Narrations,
    Component: RequestResponse,
  },
  {
    id: "a006",
    title: "请求头两条线与编码",
    narrations: a006Narrations,
    Component: HeaderLines,
  },
  {
    id: "a007",
    title: "带上 Token 不等于成功",
    narrations: a007Narrations,
    Component: TokenBoundary,
  },
  {
    id: "a008",
    title: "一个核对顺序",
    narrations: a008Narrations,
    Component: CheckOrder,
  },
  {
    id: "a009",
    title: "本期总结：四层各司其职",
    narrations: a009Narrations,
    Component: Recap,
  },
];

