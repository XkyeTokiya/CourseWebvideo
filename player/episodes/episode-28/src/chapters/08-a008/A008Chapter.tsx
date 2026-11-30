import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008Chapter.css";

const NEGATIONS = [
  { key: "不是", text: "某个时刻的接口数据在实时同步" },
  { key: "不代表", text: "系统会自动做决策" },
  { key: "不能", text: "据此推断某家企业已经部署了同样的一套系统" },
] as const;

export default function A008Chapter({ step }: ChapterStepProps) {
  const defined = step >= 1;

  return (
    <div
      className={`a8-scene scene-pad${defined ? " is-defined" : ""}`}
      data-step={step}
    >
      <header className="a8-head">
        <h1 className="a8-title">角色分工，不是实时清单</h1>
        <span className="a8-head-rule rule" aria-hidden />
      </header>

      <div className="a8-main">
        <div className="a8-bands">
          {NEGATIONS.map((item, i) => (
            <div
              className="a8-band"
              key={item.key}
              style={{ "--a8-i": String(i) } as CSSProperties}
            >
              <span className="a8-key">{item.key}</span>
              <span className="a8-text">{item.text}</span>
            </div>
          ))}
        </div>

        <aside className="a8-side card">
          <p className="a8-side-label">这页讲的是</p>
          <p className="a8-side-hero">
            它讲的是角色分工，不是一份要逐项核对的清单
          </p>
        </aside>
      </div>
    </div>
  );
}
