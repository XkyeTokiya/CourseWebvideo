import { Fragment, type CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./LayerBoundaries.css";

const states = [
  "three-bands-laid-out",
  "boundaries-declared",
  "shared-rule-established",
] as const;
type LayerState = (typeof states)[number];

const SYSTEMS = [
  { abbr: "BMS", name: "国家顶级节点业务管理系统", node: "国家顶级节点", pos: "最上层" },
  { abbr: "SNMS", name: "二级节点业务管理系统", node: "二级节点", pos: "中间" },
  { abbr: "ENMS", name: "企业节点业务管理系统", node: "企业节点", pos: "最下面" },
] as const;

export default function LayerBoundaries({ step }: ChapterStepProps) {
  const state: LayerState = states[step] ?? states[states.length - 1]!;
  const bound = state !== "three-bands-laid-out";
  const ruled = state === "shared-rule-established";

  return (
    <div
      className={`lb-scene scene-pad${bound ? " is-bound" : ""}${ruled ? " is-ruled" : ""}`}
    >
      <header className="lb-head">
        <h1 className="lb-title">三层管理边界</h1>
        <p className="lb-lead">管理侧由三级业务管理系统构成</p>
      </header>

      <div className="lb-main">
        <div className="lb-stack">
          {SYSTEMS.map((system, index) => (
            <Fragment key={system.abbr}>
              <article
                className="lb-band card"
                style={{ "--lb-i": String(index) } as CSSProperties}
              >
                <span className="lb-abbr hero-num">{system.abbr}</span>
                <span className="lb-name">{system.name}</span>
                <span className="lb-node">{system.node}</span>
              </article>
              {index < SYSTEMS.length - 1 && (
                <div className="lb-gap">
                  <span className="lb-gap-line" aria-hidden="true" />
                  <span className="lb-gap-link">承接</span>
                  <span className="lb-gap-flows">
                    <em className="is-up">↑ 提交申请</em>
                    <em className="is-down">↓ 审核分配</em>
                  </span>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <aside className="lb-rail">
          <p className="lb-rail-label">管理侧</p>
          <span className="lb-rail-line" aria-hidden="true" />
          {SYSTEMS.map((system, index) => (
            <span
              className="lb-rail-pos"
              key={system.abbr}
              style={{ "--lb-i": String(index) } as CSSProperties}
            >
              {system.pos}
            </span>
          ))}
          <div className="lb-rule">
            <p className="lb-rule-text">
              {"上下两级之间都存在交互，共同的规律是："}
              <em>{"上级负责审核分配"}</em>
              {"，"}
              <em>{"下级负责提交申请"}</em>
              {"。"}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
