import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005Chapter.css";

const states = [
  "identity-card-placed",
  "addressing-card-placed",
  "object-data-card-placed",
  "duties-converged",
] as const;

function TagGlyph() {
  return (
    <svg viewBox="0 0 56 40" className="a5-glyph" aria-hidden="true">
      <path d="M6 5 H38 L50 20 L38 35 H6 Z" className="a5-g-line" />
      <circle cx="16" cy="20" r="4.5" className="a5-g-fill" />
    </svg>
  );
}

function RouteGlyph() {
  return (
    <svg viewBox="0 0 56 40" className="a5-glyph" aria-hidden="true">
      <circle cx="10" cy="20" r="6" className="a5-g-line" />
      <circle cx="46" cy="20" r="6" className="a5-g-line" />
      <path d="M16 20 H40" className="a5-g-line a5-g-dash" />
      <path d="M33 14 L40 20 L33 26" className="a5-g-line" />
    </svg>
  );
}

function DocGlyph() {
  return (
    <svg viewBox="0 0 56 40" className="a5-glyph" aria-hidden="true">
      <rect x="12" y="4" width="32" height="32" rx="3" className="a5-g-line" />
      <path d="M19 13 H37 M19 20 H37 M19 27 H30" className="a5-g-line a5-g-thin" />
    </svg>
  );
}

function SplitGlyph() {
  return (
    <svg viewBox="0 0 56 40" className="a5-glyph" aria-hidden="true">
      <path d="M28 4 V18 M28 18 L12 26 V36 M28 18 L44 26 V36" className="a5-g-line" />
      <rect x="5" y="26" width="14" height="10" rx="2" className="a5-g-line a5-g-thin" />
      <rect x="37" y="26" width="14" height="10" rx="2" className="a5-g-line a5-g-thin" />
    </svg>
  );
}

export default function A005Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);

  return (
    <div className="a5-scene scene-pad" data-state={state}>
      <header className="a5-head">
        <h1 className="a5-title">
          三件事，<em>三种职责</em>
        </h1>
        <div className="rule a5-head-rule" />
      </header>

      <div className="a5-grid">
        <article className={`a5-card${shown >= 0 ? " is-on" : ""}`} style={{ "--a5-i": 0 } as CSSProperties}>
          <div className="a5-card-top">
            <TagGlyph />
            <span className="a5-kicker">要素一 · 标识编码</span>
          </div>
          <p className="a5-role">是谁</p>
          <p className="a5-body">
            标识编码回答“是谁”：机器、算法以及物理或虚拟资源的身份符号
          </p>
          <span className="a5-rail" aria-hidden="true" />
        </article>

        <article className={`a5-card${shown >= 1 ? " is-on" : ""}`} style={{ "--a5-i": 1 } as CSSProperties}>
          <div className="a5-card-top">
            <RouteGlyph />
            <span className="a5-kicker">要素二 · 解析记录</span>
          </div>
          <p className="a5-role">到哪里找</p>
          <p className="a5-body">
            提供主机名与 IP 地址之间的映射，以及解析服务器之间的关联，帮助寻找对象的网络位置
          </p>
          <span className="a5-rail" aria-hidden="true" />
        </article>

        <article className={`a5-card${shown >= 2 ? " is-on" : ""}`} style={{ "--a5-i": 2 } as CSSProperties}>
          <div className="a5-card-top">
            <DocGlyph />
            <span className="a5-kicker">要素三 · 对象数据</span>
          </div>
          <p className="a5-role">它是什么</p>
          <p className="a5-body">
            通过数据模型表示对象在生产、制造和使用中的信息
          </p>
          <span className="a5-rail" aria-hidden="true" />
        </article>

        <article className={`a5-card a5-card-sum${shown >= 3 ? " is-on" : ""}`} style={{ "--a5-i": 3 } as CSSProperties}>
          <div className="a5-card-top">
            <SplitGlyph />
            <span className="a5-kicker">收束 · 分工边界</span>
          </div>
          <p className="a5-role">各有职责</p>
          <p className="a5-body a5-body-exact">
            身份、位置、内容三件事职责不同：编码不是全部数据，解析记录也不是一张属性表
          </p>
          <span className="a5-rail" aria-hidden="true" />
        </article>
      </div>
    </div>
  );
}
