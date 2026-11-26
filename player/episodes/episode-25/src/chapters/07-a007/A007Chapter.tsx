import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007Chapter.css";

const states = [
  "division-stated",
  "attribute-defined",
  "three-types-placed",
  "border-noted",
] as const;

const TYPES = [
  { id: "basic", label: "对象基本数据：", text: "描述产品、设备或者软件本身" },
  { id: "subject", label: "主体数据：", text: "说明对象属于哪个企业、哪个机构或哪个自然人" },
  { id: "place", label: "位置数据：", text: "描述对象的物理位置或逻辑位置" },
] as const;

export default function A007Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const shown = states.indexOf(state);
  const defined = shown >= 1;
  const types = shown >= 2;
  const border = shown >= 3;

  return (
    <div className="a7-scene scene-pad" data-state={state}>
      <header className="a7-head">
        <h1 className="a7-title">
          对象数据之一：<em>属性数据</em>
        </h1>
        <div className="rule a7-head-rule" />
      </header>

      <div className="a7-tree">
        <div className={`a7-root${shown >= 0 ? " is-on" : ""}`}>
          <div className="a7-root-row">
            <span className="a7-root-label">对象数据</span>
            <span className="a7-root-split" aria-hidden="true" />
            <span className="a7-branch a7-branch-attr">属性数据</span>
            <span className="a7-branch a7-branch-event">事件数据</span>
          </div>
          <span className="a7-root-note">对象数据分成两种：属性数据和事件数据</span>
        </div>

        <div className={`a7-def${defined ? " is-on" : ""}`}>
          <p className="a7-def-line">
            属性数据描述对象<strong>固有</strong>、并能和其他实体
            <strong>区分开来</strong>的特征
          </p>
        </div>
      </div>

      <div className="a7-types">
        {TYPES.map((type, index) => (
          <article
            key={type.id}
            className={`a7-type${types ? " is-on" : ""}`}
            style={{ "--a7-i": index } as CSSProperties}
          >
            <span className="a7-type-no" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="a7-type-body">
              <strong>{type.label}</strong>
              <span>{type.text}</span>
            </p>
            <span className="a7-type-rule" aria-hidden="true" />
          </article>
        ))}
      </div>

      <footer className={`a7-takeaway${border ? " is-on" : ""}`}>
        <span className="a7-takeaway-mark" aria-hidden="true" />
        属性是“固有”的，但不意味着它是永不变化的静态字段
      </footer>
    </div>
  );
}
