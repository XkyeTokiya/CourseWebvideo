import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const STATE_BY_STEP = [
  "parallel-planes-established",
  "six-roles-divided",
  "evidence-required",
] as const;
type A8State = (typeof STATE_BY_STEP)[number];

type Group = { idx: string; layer: string; role: string; side: "left" | "right" };

const GROUPS: Group[] = [
  { idx: "01", layer: "基础设施", role: "承载与权限", side: "left" },
  { idx: "02", layer: "网络", role: "边界与隔离", side: "left" },
  { idx: "03", layer: "应用", role: "身份与行为", side: "left" },
  { idx: "04", layer: "数据", role: "生命周期", side: "right" },
  { idx: "05", layer: "安全管理", role: "制度与响应", side: "right" },
  { idx: "06", layer: "物理与环境", role: "机房现场条件", side: "right" },
];

const RING_NODES = [
  { x: 182, y: 100 },
  { x: 146, y: 162 },
  { x: 74, y: 162 },
  { x: 38, y: 100 },
  { x: 74, y: 38 },
  { x: 146, y: 38 },
];

function GroupCards({ side }: { side: "left" | "right" }) {
  const items = GROUPS.filter((group) => group.side === side);
  return (
    <div className={`ov-col is-${side}`}>
      {items.map((group, index) => (
        <article
          className="ov-card"
          key={group.idx}
          style={{ "--ov-i": String(index) } as CSSProperties}
        >
          <div className="ov-card-body">
            <span className="ov-card-idx">{group.idx}</span>
            <p className="ov-card-role">{group.role}</p>
            <span className="ov-card-layer">{group.layer}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function A008({ step }: ChapterStepProps) {
  const state: A8State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const rolesVisible = state !== "parallel-planes-established";
  const evidenceVisible = state === "evidence-required";

  return (
    <div
      className={`ov-scene scene-pad${rolesVisible ? " is-roles" : ""}${
        evidenceVisible ? " is-evidence" : ""
      }`}
    >
      <header className="ov-head">
        <p className="ov-layer">
          <span className="ov-num hero-num">08</span>
          六层覆盖
        </p>
        <h2 className="ov-title">六层并列覆盖同一节点</h2>
        <span className="ov-head-rule" aria-hidden />
        <p className="ov-head-note">覆盖关系</p>
      </header>

      <div className="ov-body">
        <GroupCards side="left" />

        <aside className="ov-anchor">
          <p className="ov-anchor-kicker">覆盖对象</p>
          <p className="ov-anchor-hero">
            同一个
            <br />
            二级节点
          </p>

          <svg className="ov-ring" viewBox="0 0 220 200" aria-hidden>
            {RING_NODES.map((node, index) => (
              <line
                className="ov-ring-link"
                key={`link-${index}`}
                x1="110"
                y1="100"
                x2={node.x}
                y2={node.y}
              />
            ))}
            <circle className="ov-ring-core" cx="110" cy="100" r="21" />
            {RING_NODES.map((node, index) => (
              <rect
                className="ov-ring-node"
                key={`node-${index}`}
                x={node.x - 16}
                y={node.y - 11}
                width="32"
                height="22"
                style={{ "--ov-i": String(index) } as CSSProperties}
              />
            ))}
          </svg>

          <p className="ov-anchor-fact">六块并列责任面</p>
          <p className="ov-anchor-anti">不是从外到内的攻击路线</p>
        </aside>

        <GroupCards side="right" />
      </div>

      <footer className="ov-evidence" aria-hidden={!evidenceVisible}>
        <span className="ov-evidence-label">证据要求</span>
        <p className="ov-evidence-main">六个层面，每一层都要有对应的管理或技术证据</p>
        <span className="ov-evidence-sep" aria-hidden />
        <p className="ov-evidence-strong">
          任何一个层面，都<b>不能</b>用单个设备去替代
        </p>
      </footer>
    </div>
  );
}
