import type { ChapterDef } from "../../../src/shared/presentation-runtime/registry/types";
import Cover from "./chapters/00-cover/Cover";
import { narrations as coverNarrations } from "./chapters/00-cover/narrations";
import OpeningIssues from "./chapters/01-a001/OpeningIssues";
import { narrations as openingIssuesNarrations } from "./chapters/01-a001/narrations";
import DataFoundation from "./chapters/02-a002/DataFoundation";
import { narrations as dataFoundationNarrations } from "./chapters/02-a002/narrations";
import ResponsibilitySync from "./chapters/03-a003/ResponsibilitySync";
import { narrations as responsibilitySyncNarrations } from "./chapters/03-a003/narrations";
import UpstreamInterface from "./chapters/04-a004/UpstreamInterface";
import { narrations as upstreamInterfaceNarrations } from "./chapters/04-a004/narrations";
import RecursiveExchange from "./chapters/05-a005/RecursiveExchange";
import { narrations as recursiveExchangeNarrations } from "./chapters/05-a005/narrations";
import EnterpriseRegistry from "./chapters/06-a006/EnterpriseRegistry";
import { narrations as enterpriseRegistryNarrations } from "./chapters/06-a006/narrations";
import PerformanceEvidence from "./chapters/07-a007/PerformanceEvidence";
import { narrations as performanceEvidenceNarrations } from "./chapters/07-a007/narrations";
import MechanismBands from "./chapters/08-a008/MechanismBands";
import { narrations as mechanismBandsNarrations } from "./chapters/08-a008/narrations";
import DeploymentPaths from "./chapters/09-a009/DeploymentPaths";
import { narrations as deploymentPathsNarrations } from "./chapters/09-a009/narrations";
import AcceptanceChecklist from "./chapters/10-a010/AcceptanceChecklist";
import { narrations as acceptanceChecklistNarrations } from "./chapters/10-a010/narrations";

export const id = "episode-44";
export const title = "二级节点建设：数据、接口与性能";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "cover",
    title: "封面",
    narrations: coverNarrations,
    Component: Cover,
  },
  {
    id: "a001",
    title: "上线验收的四个问题",
    narrations: openingIssuesNarrations,
    Component: OpeningIssues,
  },
  {
    id: "a002",
    title: "数据底座与元数据",
    narrations: dataFoundationNarrations,
    Component: DataFoundation,
  },
  {
    id: "a003",
    title: "责任边界与同步",
    narrations: responsibilitySyncNarrations,
    Component: ResponsibilitySync,
  },
  {
    id: "a004",
    title: "上行：国家顶级节点",
    narrations: upstreamInterfaceNarrations,
    Component: UpstreamInterface,
  },
  {
    id: "a005",
    title: "递归：请求与响应",
    narrations: recursiveExchangeNarrations,
    Component: RecursiveExchange,
  },
  {
    id: "a006",
    title: "企业侧与注册管理",
    narrations: enterpriseRegistryNarrations,
    Component: EnterpriseRegistry,
  },
  {
    id: "a007",
    title: "性能指标与归属",
    narrations: performanceEvidenceNarrations,
    Component: PerformanceEvidence,
  },
  {
    id: "a008",
    title: "机制与扩展路径",
    narrations: mechanismBandsNarrations,
    Component: MechanismBands,
  },
  {
    id: "a009",
    title: "自建与委托部署",
    narrations: deploymentPathsNarrations,
    Component: DeploymentPaths,
  },
  {
    id: "a010",
    title: "四层验收清单",
    narrations: acceptanceChecklistNarrations,
    Component: AcceptanceChecklist,
  },
];
