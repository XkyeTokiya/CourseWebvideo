import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004Consistency.css";

const states = [
  "correspondence-required",
  "analogy-anchored",
  "inconsistency-fails",
] as const;

const ROWS = [
  { id: "01", name: "单位信息", analogy: "好比 · 招牌", target: "申请主体" },
  { id: "02", name: "法人信息", analogy: "好比 · 负责人", target: "责任人" },
  { id: "03", name: "联系人信息", analogy: "好比 · 接电话的人", target: "联系路径" },
] as const;

const LINK_TOP = [160, 304, 448] as const;

export default function A004Consistency({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const thesisOn = phase >= 2;

  return (
    <div className={`cr-scene scene-pad cr-phase-${phase}`}>
      <header className="cr-head">
        <div className="cr-head-main">
          <p className="cr-kicker">接着看 · 一致性</p>
          <h1 className="cr-title">
            三类信息要<em>对应</em>
          </h1>
        </div>
        <p className="cr-head-note">对应关系</p>
      </header>

      <div className="rule cr-head-rule" />

      <div className="cr-body">
        <div className="cr-main">
          <div className="cr-left">
            <div className="cr-left-head">
              <p className="cr-col-kicker">三类信息</p>
              <p className="cr-col-sub">必须彼此对应</p>
            </div>
            <ul className="cr-rows">
              {ROWS.map((row, i) => (
                <li
                  key={row.id}
                  className="cr-row"
                  style={{ "--cr-i": String(i) } as CSSProperties}
                >
                  <span className="cr-row-id hero-num">{row.id}</span>
                  <span className="cr-row-name">{row.name}</span>
                  <span className="cr-row-tag">{row.analogy}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="cr-right">
            <div className="cr-right-head">
              <p className="cr-col-kicker">对应到</p>
              <p className="cr-right-title">三类信息指向同一个申请主体</p>
            </div>
            <ul className="cr-targets">
              {ROWS.map((row) => (
                <li key={row.id} className="cr-target">
                  <span className="cr-target-name">{row.target}</span>
                </li>
              ))}
            </ul>
            <svg className="cr-ring" viewBox="0 0 400 400" aria-hidden>
              <circle cx="200" cy="200" r="178" />
              <circle cx="200" cy="200" r="128" />
              <circle cx="200" cy="200" r="78" />
              <path d="M200 8 V58 M200 342 V392 M8 200 H58 M342 200 H392" />
            </svg>
          </div>

          {LINK_TOP.map((top, i) => (
            <span
              key={top}
              className="cr-link"
              style={{ top, "--cr-i": String(i) } as CSSProperties}
              aria-hidden
            />
          ))}
        </div>

        <div className={`cr-thesis${thesisOn ? " is-on" : ""}`}>
          <span className="cr-thesis-kicker">对不上</span>
          <p className="cr-thesis-text">三者对不上，申请在审核时就会站不住</p>
        </div>
      </div>
    </div>
  );
}
