import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009Chapter.css";
import m003 from "./assets/m003.png";

const states = [
  "path-stated",
  "attribute-examples-placed",
  "event-role-judged",
] as const;

const ATTRIBUTES = [
  "产品名称",
  "排量",
  "气缸数量",
  "适用车型",
  "产品编号",
  "燃油类型",
  "特殊功能",
  "生产日期",
] as const;

export default function A009Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const listed = shown >= 1;
  const judged = shown >= 2;

  return (
    <div className="a9-scene scene-pad" data-state={state}>
      <header className="a9-head">
        <h1 className="a9-title">
          从<em>对象需求</em>出发建模
        </h1>
        <div className="rule a9-head-rule" />
      </header>

      <div className="a9-main">
        <figure className="a9-media">
          <div className="a9-shot card">
            <img src={m003} alt="发动机对象资料核对语境（占位图，原图待提供）" />
            <span className="a9-photo-tag">现场图 · 原图待提供</span>
          </div>
          <figcaption className="a9-media-cap">先从对象本身出发，再谈怎么记</figcaption>
        </figure>

        <div className="a9-flow">
          <section className="a9-step a9-step-path">
            <span className="a9-code" aria-hidden="true">01</span>
            <p className="a9-line">
              先确认对象，找出能<strong>稳定描述</strong>它的属性，再补足可管理的定义维度
            </p>
          </section>

          <section className={`a9-step a9-step-list${listed ? " is-on" : ""}`}>
            <span className="a9-code" aria-hidden="true">02</span>
            <div className="a9-list-body">
              <p className="a9-list-tag">发动机属性例：</p>
              <div className="a9-chips">
                {ATTRIBUTES.map((item, index) => (
                  <span key={item} className="a9-chip-wrap">
                    <span
                      className="a9-chip"
                      style={{ "--a9-i": index } as CSSProperties}
                    >
                      {item}
                    </span>
                    {index < ATTRIBUTES.length - 1 && (
                      <span className="a9-sep" aria-hidden="true">
                        、
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>

      <footer className={`a9-judge${judged ? " is-on" : ""}`}>
        <span className="a9-judge-mark" aria-hidden="true" />
        生产、装配、流通或使用中的状态变化——例如从装配完成到投入运行——用事件表达
      </footer>
    </div>
  );
}
