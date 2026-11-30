import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010Chapter.css";

const states = [
  "dimensions-listed",
  "conventions-noted",
  "definition-managed",
] as const;

const DIMENSIONS = [
  "中文名称",
  "英文名称",
  "数据类型",
  "最小长度",
  "最大长度",
  "是否必填",
] as const;

const CONVENTIONS = [
  "英文名称以小写字母开头，并采用组合词",
  "数据类型匹配实际取值",
  "长度与必填性按属性情况确定",
] as const;

export default function A010Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const conventions = shown >= 1;
  const managed = shown >= 2;

  return (
    <div className="a10-scene scene-pad" data-state={state}>
      <header className="a10-head">
        <h1 className="a10-title">
          为属性定义<em>元数据</em>
        </h1>
        <div className="rule a10-head-rule" />
      </header>

      <p className="a10-lead">
        六个维度：中文名称、英文名称、数据类型、最小长度、最大长度、是否必填
      </p>

      <div className="a10-strip">
        {DIMENSIONS.map((dimension, index) => (
          <section
            key={dimension}
            className="a10-dim"
            style={{ "--a10-i": index } as CSSProperties}
          >
            <span className="a10-dim-no" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="a10-dim-name">{dimension}</p>
          </section>
        ))}
      </div>

      <div className="a10-body">
        <section className={`a10-conventions${conventions ? " is-on" : ""}`}>
          <p className="a10-tag">例中的约定</p>
          <div className="a10-lines">
            {CONVENTIONS.map((item, index) => (
              <p
                key={item}
                className="a10-line"
                style={{ "--a10-i": index } as CSSProperties}
              >
                {item}
              </p>
            ))}
          </div>
        </section>

        <section className={`a10-meaning${managed ? " is-on" : ""}`}>
          <p className="a10-tag a10-tag-accent">意义</p>
          <p className="a10-meaning-line">
            属性从自然语言描述，变成<strong>一致、可管理</strong>的数据定义，方便不同系统理解同一个属性
          </p>
        </section>
      </div>
    </div>
  );
}
