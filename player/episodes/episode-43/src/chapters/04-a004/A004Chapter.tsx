import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A004Chapter.css";

const states = [
  "definition-context-set",
  "rationale-established",
  "criteria-surfaced",
  "eligibility-confirmed",
] as const;

const CRITERIA = [
  { no: "01", text: "能不能代表需求" },
  { no: "02", text: "能不能持续协调伙伴" },
  { no: "03", text: "愿不愿承担建设责任" },
] as const;

export default function A004Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stepIndex = states.indexOf(state);
  const hasRationale = stepIndex >= 1;
  const hasCriteria = stepIndex >= 2;
  const hasTakeaway = stepIndex >= 3;

  return (
    <div className="a4-scene scene-pad" data-state={state}>
      <header className="a4-anchor">
        <span className="a4-anchor-mark dot-accent" aria-hidden />
        <span className="a4-anchor-title">建设模式 · 单企业牵头</span>
        <span className="a4-anchor-rule" aria-hidden />
        <span className="a4-anchor-meta">模式之一</span>
      </header>

      <div className="a4-head">
        <p className="a4-kicker">建设模式之一</p>
        <h2 className="a4-title">单企业牵头建设</h2>
      </div>

      <div className="a4-row1">
        <section className="a4-context">
          <div className="a4-def">
            <span className="a4-tag">模式定义</span>
            <p className="a4-def-text">
              由<em>一家行业龙头企业</em>来建设这个二级节点
            </p>
          </div>

          <div className={`a4-why${hasRationale ? " is-on" : ""}`} aria-hidden={!hasRationale}>
            <span className="a4-tag a4-tag-green">龙头带动的理由</span>
            <div className="a4-reason">
              <span className="a4-reason-mark" aria-hidden />
              <p>最了解行业痛点，能代表行业需求</p>
            </div>
            <div className="a4-reason">
              <span className="a4-reason-mark" aria-hidden />
              <p>有能力推动上下游一起协同</p>
            </div>
            <div className="a4-flow" aria-hidden={false}>
              <span className="a4-flow-node">单点项目</span>
              <svg className="a4-flow-arrow" viewBox="0 0 120 20" aria-hidden>
                <path d="M2 10 H104" />
                <path d="M94 2 L116 10 L94 18" />
              </svg>
              <span className="a4-flow-node is-wide">整个行业的事</span>
            </div>
          </div>
        </section>

        <figure className="a4-media">
          <div className="a4-photo-frame">
            <img className="a4-photo" src={m002} alt="匿名龙头与上下游协作场景占位图" />
            <span className="a4-photo-flag">占位图</span>
          </div>
          <figcaption className="a4-media-cap">
            匿名龙头情境 · M002 占位图 · 原图待提供
          </figcaption>
        </figure>
      </div>

      <div className={`a4-criteria${hasCriteria ? " is-on" : ""}`} aria-hidden={!hasCriteria}>
        <p className="a4-criteria-label">
          判断它够不够格当这个牵头者 · 看组织能力与行业影响力
        </p>
        <div className="a4-criteria-row">
          {CRITERIA.map((item, index) => (
            <div
              key={item.no}
              className="a4-criteria-card"
              style={{ "--a4-i": String(index) } as CSSProperties}
            >
              <span className="a4-criteria-no">{item.no}</span>
              <p className="a4-criteria-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`a4-take${hasTakeaway ? " is-on" : ""}`} aria-hidden={!hasTakeaway}>
        <span className="a4-take-mark" aria-hidden />
        <p className="a4-take-lead">
          行业里存在这样一个<em>能扛起责任的牵头者</em>
        </p>
        <span className="a4-take-arrow" aria-hidden>
          →
        </span>
        <p className="a4-take-verdict">这种模式就成立</p>
      </div>
    </div>
  );
}
