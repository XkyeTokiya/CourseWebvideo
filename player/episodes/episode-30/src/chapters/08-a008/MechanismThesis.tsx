import { Fragment } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./MechanismThesis.css";

const states = ["chain-recapped", "ownership-thesis-settled"] as const;
type MechanismState = (typeof states)[number];

const CHAIN = [
  { tag: "SNMS → BMS", text: "申请二级前缀" },
  { tag: "ENMS → SNMS", text: "申请企业三级前缀" },
  { tag: "按路径", text: "托管或自建，确定数据管理责任" },
] as const;

export default function MechanismThesis({ step }: ChapterStepProps) {
  const state: MechanismState = states[step] ?? states[states.length - 1]!;
  const settled = state === "ownership-thesis-settled";

  return (
    <div className={`mh-scene scene-pad${settled ? " is-settled" : ""}`}>
      <header className="mh-head">
        <h1 className="mh-title">机制收拢：资源与责任</h1>
        <p className="mh-lead">整个机制可以捋一遍：两段申请，一次路径选择</p>
      </header>

      <div className="mh-split">
        <section className="mh-chain card">
          <span className="mh-label">机制链</span>
          <div className="mh-chain-body">
            {CHAIN.map((item, index) => (
              <Fragment key={item.tag}>
                <div className="mh-step">
                  <span className="mh-tag">{item.tag}</span>
                  <p className="mh-step-text">{item.text}</p>
                </div>
                {index < CHAIN.length - 1 && (
                  <span className="mh-link" aria-hidden="true">
                    ↓
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </section>

        <section className="mh-thesis card">
          <span className="mh-label">归属判断</span>
          <div className="mh-thesis-body">
            <p className="mh-thesis-main">
              前缀分配和指向配置，属于上级系统的边界
            </p>
            <p className="mh-thesis-sub">
              企业标识数据由谁承担，取决于企业选择的路径
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
