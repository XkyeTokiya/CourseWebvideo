import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const states = ["signal-anchor-built", "contact-exclusions", "signal-carried"] as const;

const DOTS = Array.from({ length: 18 }, (_, i) => i);

export default function A003({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const scopeOn = phase >= 1;
  const carried = phase >= 2;

  return (
    <div className={`rf-scene scene-pad rf-phase-${phase}`}>
      <header className="rf-head">
        <h1 className="rf-title">不靠碰，不靠看</h1>
      </header>

      <div className="rf-body">
        <div className="rf-groups">
          <article className="rf-card">
            <span className="rf-card-tag">识别</span>
            <p className="rf-card-title">识别特定目标对象</p>
            <p className="rf-card-note">通过无线电讯号完成</p>
          </article>
          <article className="rf-card">
            <span className="rf-card-tag">读写</span>
            <p className="rf-card-title">读取标签数据</p>
            <p className="rf-card-note">部分标签还支持写入</p>
          </article>
        </div>

        <div className="rf-links" aria-hidden>
          <span className="rf-link">
            <span className="rf-link-fill" />
          </span>
          <span className="rf-link">
            <span className="rf-link-fill" />
          </span>
        </div>

        <div className="rf-anchor">
          <span className="rf-anchor-tag">识别方式</span>
          <p className="rf-anchor-text">无线电讯号</p>
          <span className="rf-anchor-dots" aria-hidden>
            {DOTS.map((i) => (
              <span
                key={i}
                className="rf-dot"
                style={{ "--rf-i": String(i) } as CSSProperties}
              />
            ))}
          </span>
        </div>

        <div className={`rf-scope${scopeOn ? " is-on" : ""}`} aria-hidden={!scopeOn}>
          <span className="rf-scope-tag">不需要</span>
          <div className="rf-scope-items">
            <span className="rf-scope-item">
              <span className="rf-scope-x" aria-hidden>
                ×
              </span>
              机械接触
            </span>
            <span className="rf-scope-item">
              <span className="rf-scope-x" aria-hidden>
                ×
              </span>
              光学接触
            </span>
          </div>
          <p className="rf-scope-note">识别系统与目标对象之间</p>
        </div>

        <div className={`rf-judgment${carried ? " is-on" : ""}`} aria-hidden={!carried}>
          <span className="rf-judgment-mark" aria-hidden>
            判断
          </span>
          <p className="rf-judgment-text">
            不靠碰，不靠看，靠的是无线电讯号在空中传递
          </p>
        </div>
      </div>
    </div>
  );
}
