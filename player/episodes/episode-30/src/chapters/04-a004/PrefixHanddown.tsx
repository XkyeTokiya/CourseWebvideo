import { Fragment } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./PrefixHanddown.css";

const states = [
  "enterprise-request-entered",
  "two-links-distinguished",
  "prefix-defined",
  "ranges-handed-down",
  "ownership-settled",
] as const;
type PrefixState = (typeof states)[number];

const ROWS = [
  { abbr: "BMS", name: "国家顶级节点业务管理系统", scope: "二级范围" },
  { abbr: "SNMS", name: "二级节点业务管理系统", scope: "企业范围" },
  { abbr: "ENMS", name: "企业节点业务管理系统", scope: "企业标识" },
] as const;

export default function PrefixHanddown({ step }: ChapterStepProps) {
  const state: PrefixState = states[step] ?? states[states.length - 1]!;
  const distinguished = state !== "enterprise-request-entered";
  const prefixDefined = step >= 2;
  const ranged = step >= 3;
  const settled = step >= 4;

  return (
    <div
      className={`dn-scene scene-pad${distinguished ? " is-distinguished" : ""}${
        prefixDefined ? " is-prefix" : ""
      }${ranged ? " is-ranged" : ""}${settled ? " is-settled" : ""}`}
    >
      <header className="dn-head">
        <h1 className="dn-title">下行：企业前缀与层级归属</h1>
        <p className="dn-lead">
          企业通过自己的 ENMS，向所在二级节点的 SNMS 申请企业标识前缀
        </p>
      </header>

      <div className="dn-main">
        <section className="dn-link card">
          <div className="dn-node">
            <span className="dn-node-kicker">二级节点</span>
            <span className="dn-node-name">SNMS</span>
            <span className="dn-node-sub">二级节点业务管理系统</span>
          </div>

          <div className="dn-lanes">
            <span className="dn-lane is-up">↑ 申请企业标识前缀</span>
            <span className="dn-lane is-down">↓ 审核，赋予标识三级前缀</span>
          </div>

          <div className="dn-node is-enterprise">
            <span className="dn-node-kicker">企业节点</span>
            <span className="dn-node-name">ENMS</span>
            <span className="dn-node-sub">企业节点业务管理系统</span>
          </div>

          <div className="dn-oppose">
            <p className="dn-oppose-lead">
              这段申请，与二级节点向上申请，是两段不同的关系
            </p>
            <span className="dn-oppose-chip">上行链：SNMS → BMS</span>
          </div>
        </section>

        <section className="dn-scope card">
          <div className="dn-prefix">
            <div className="dn-prefix-top">
              <span className="dn-prefix-label">企业标识前缀</span>
              <span className="dn-prefix-token" aria-hidden="true">
                — — — —
              </span>
            </div>
            <p className="dn-prefix-def">
              它规定的是：谁能在什么范围内，继续往下组织标识。
            </p>
          </div>

          <div className="dn-rows">
            {ROWS.map((row, index) => (
              <Fragment key={row.abbr}>
                <article className="dn-row">
                  <span className="dn-abbr hero-num">{row.abbr}</span>
                  <span className="dn-row-name">{row.name}</span>
                  <span className="dn-row-side">
                    <span className="dn-scope-label">{row.scope}</span>
                    <span className="dn-tag">审核与管理</span>
                  </span>
                </article>
                {index < ROWS.length - 1 && (
                  <div className="dn-hand" aria-hidden="true">
                    <span>↓ 交给</span>
                  </div>
                )}
              </Fragment>
            ))}
          </div>

          <p className="dn-summary">
            资源从哪里获得，下一级前缀由谁分配，在每一层都有明确的归属。
          </p>
        </section>
      </div>
    </div>
  );
}
