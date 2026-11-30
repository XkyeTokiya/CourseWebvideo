import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001EntryGap.css";

const states = [
  "entry-gap-posed",
  "needs-chained",
  "capability-question-dominant",
] as const;
type EntryGapState = (typeof states)[number];

const NEEDS = [
  { id: "01", name: "接数据", desc: "接上企业自己已有的数据" },
  { id: "02", name: "管标识", desc: "让这些标识数据能够被治理" },
  { id: "03", name: "撑应用", desc: "让业务应用能找到标识数据" },
] as const;

export default function A001EntryGap({ step }: ChapterStepProps) {
  const state: EntryGapState = states[step] ?? states[states.length - 1]!;
  const chained = state !== "entry-gap-posed";
  const dominant = state === "capability-question-dominant";

  return (
    <div
      className={`eg-scene scene-pad${chained ? " is-chained" : ""}${dominant ? " is-question" : ""}`}
    >
      <div className="eg-main">
        <section className="eg-side">
          <figure className="eg-media">
            <img src={m001} alt="匿名制造企业现场占位图，真实图片待提供" />
            <figcaption>匿名制造企业现场 · 图片占位，真实素材待提供</figcaption>
          </figure>

          <div className="eg-premise card">
            <p className="eg-premise-label">现状</p>
            <p className="eg-premise-main">只有标识注册入口</p>
            <span className="eg-premise-stamp">不够</span>
          </div>
        </section>

        <section className="eg-content">
          <header className="eg-head">
            <p className="eg-kicker">企业节点 · 现场问题</p>
            <h1 className="eg-title">
              <span>接数据</span>
              <i aria-hidden="true">/</i>
              <span>管标识</span>
              <i aria-hidden="true">/</i>
              <span>撑应用</span>
            </h1>
          </header>

          <div className="eg-chain-wrap">
            <ol className="eg-chain">
              {NEEDS.map((need, index) => (
                <li
                  className="eg-item"
                  key={need.id}
                  style={{ "--eg-i": String(index) } as CSSProperties}
                >
                  <span className="eg-link" aria-hidden="true" />
                  <div className="eg-slot">
                    <div className="eg-ghost" aria-hidden="true">
                      <span className="eg-ghost-plus">+</span>
                    </div>
                    <div className="eg-card card">
                      <span className="eg-card-idx hero-num">{need.id}</span>
                      <div className="eg-card-copy">
                        <p className="eg-card-name">{need.name}</p>
                        <p className="eg-card-desc">{need.desc}</p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <svg className="eg-bracket" viewBox="0 0 48 534" aria-hidden="true">
              <path d="M6 4 H40 V530 H6" />
            </svg>
          </div>
        </section>
      </div>

      <div className="eg-question" aria-hidden={!dominant}>
        <div className="eg-question-plate">
          <span className="eg-question-mark hero-num" aria-hidden="true">
            ?
          </span>
          <div className="eg-question-copy">
            <p className="eg-question-text">这些能力靠什么组织起来？</p>
            <p className="eg-question-sub">这就是我们要解决的问题。</p>
          </div>
        </div>
      </div>
    </div>
  );
}
