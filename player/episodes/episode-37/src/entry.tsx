import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import A001IdentityQuestion from "./chapters/01-a001/A001IdentityQuestion";
import { narrations as a001Narrations } from "./chapters/01-a001/narrations";
import PassiveCarrier from "./chapters/02-a002/PassiveCarrier";
import { narrations as a002Narrations } from "./chapters/02-a002/narrations";
import ActiveDefinition from "./chapters/03-a003/ActiveDefinition";
import { narrations as a003Narrations } from "./chapters/03-a003/narrations";
import ActiveBoundary from "./chapters/04-a004/ActiveBoundary";
import { narrations as a004Narrations } from "./chapters/04-a004/narrations";
import FourFeatures from "./chapters/05-a005/FourFeatures";
import { narrations as a005Narrations } from "./chapters/05-a005/narrations";
import TypePivot from "./chapters/06-a006/TypePivot";
import { narrations as a006Narrations } from "./chapters/06-a006/narrations";
import SmartCard from "./chapters/07-a007/SmartCard";
import { narrations as a007Narrations } from "./chapters/07-a007/narrations";
import ContainerRelation from "./chapters/08-a008/ContainerRelation";
import { narrations as a008Narrations } from "./chapters/08-a008/narrations";
import AppPlacement from "./chapters/09-a009/AppPlacement";
import { narrations as a009Narrations } from "./chapters/09-a009/narrations";
import FourLayerChain from "./chapters/10-a010/FourLayerChain";
import { narrations as a010Narrations } from "./chapters/10-a010/narrations";
import JudgmentBoundary from "./chapters/11-a011/JudgmentBoundary";
import { narrations as a011Narrations } from "./chapters/11-a011/narrations";
import OpeningReturn from "./chapters/12-a012/OpeningReturn";
import { narrations as a012Narrations } from "./chapters/12-a012/narrations";

export const id = "episode-37";
export const title = "主动标识载体与 UICC";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    stepDurationsMs: [15000],
    Component: Cover,
  },
  { id: "a001", title: "这个终端到底是谁", narrations: a001Narrations, Component: A001IdentityQuestion },
  { id: "a002", title: "先看被动载体", narrations: a002Narrations, Component: PassiveCarrier },
  { id: "a003", title: "主动标识载体：嵌入与连接", narrations: a003Narrations, Component: ActiveDefinition },
  { id: "a004", title: "“主动”的两层边界", narrations: a004Narrations, Component: ActiveBoundary },
  { id: "a005", title: "四项特征", narrations: a005Narrations, Component: FourFeatures },
  { id: "a006", title: "类型与 UICC 入口", narrations: a006Narrations, Component: TypePivot },
  { id: "a007", title: "UICC 是智能卡", narrations: a007Narrations, Component: SmartCard },
  { id: "a008", title: "UICC 作为容器", narrations: a008Narrations, Component: ContainerRelation },
  { id: "a009", title: "工业标识应用的位置", narrations: a009Narrations, Component: AppPlacement },
  { id: "a010", title: "四层链与载体层", narrations: a010Narrations, Component: FourLayerChain },
  { id: "a011", title: "怎么判断，守住什么", narrations: a011Narrations, Component: JudgmentBoundary },
  { id: "a012", title: "回到开场", narrations: a012Narrations, Component: OpeningReturn },
];
