import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006Chapter.css";

const states = [
  "model-defined",
  "lifecycle-image-built",
  "lifecycle-scope-clarified",
  "value-criteria-stated",
] as const;

const SORTS = ["梳理数据", "理清关联关系", "确定组织形式"] as const;
const PHASES = ["生产", "制造", "使用"] as const;

export default function A006Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const built = shown >= 1;
  const clarified = shown >= 2;
  const goal = shown >= 3;

  return (
    <div className="a6-scene scene-pad" data-state={state}>
      <header className="a6-head">
        <h1 className="a6-title">
          标识数据模型 <span className="a6-title-code">IDM</span>
        </h1>
        <div className="rule a6-head-rule" />
      </header>

      <div className="a6-main">
        <section className={`a6-layer a6-condition${shown >= 0 ? " is-on" : ""}`}>
          <p className="a6-tag">条件 · 模拟与抽象</p>
          <p className="a6-condition-line">
            对可识别数字对象现实世界特征的模拟和抽象：梳理数据、理清关联关系、确定组织形式
          </p>
          <div className="a6-sorts">
            {SORTS.map((item, index) => (
              <span
                key={item}
                className="a6-sort"
                style={{ "--a6-i": index } as CSSProperties}
              >
                <span className="a6-sort-mark" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className={`a6-layer a6-key${built ? " is-on" : ""}`}>
          <div className="a6-key-top">
            <p className="a6-tag a6-tag-key">关键 · 数字画像</p>
            <span className={`a6-scope${clarified ? " is-on" : ""}`}>
              生命周期是一种组织视角
            </span>
          </div>

          <p className="a6-key-line">
            为对象建立<strong>面向生命周期</strong>的数字画像，而不只描述某个时刻
          </p>

          <div className="a6-axis">
            <span className="a6-axis-rail" aria-hidden="true" />
            {PHASES.map((phase, index) => (
              <span
                key={phase}
                className="a6-phase"
                style={{ "--a6-i": index } as CSSProperties}
              >
                <span className="a6-phase-node" aria-hidden="true" />
                <span className="a6-phase-label">{phase}</span>
              </span>
            ))}
            <span className="a6-axis-tick" aria-hidden="true" />
          </div>

          <p className={`a6-scope-note${clarified ? " is-on" : ""}`}>
            不意味着数据会自动生成或更新
          </p>
        </section>

        <section className={`a6-layer a6-goal${goal ? " is-on" : ""}`}>
          <p className="a6-tag a6-tag-goal">目标 · 评价标准</p>
          <p className="a6-goal-line">
            价值<strong>不在字段数量</strong>，而在帮助不同系统形成对同一对象及其关系的一致理解
          </p>
          <div className="a6-goal-systems" aria-hidden="true">
            <span className="a6-sys" />
            <span className="a6-sys-link" />
            <span className="a6-sys" />
            <span className="a6-sys-link" />
            <span className="a6-sys" />
          </div>
        </section>
      </div>
    </div>
  );
}
