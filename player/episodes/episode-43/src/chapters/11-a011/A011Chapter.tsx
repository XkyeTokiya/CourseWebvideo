import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011Chapter.css";

const states = [
  "decision-order",
  "structure-questions",
  "resource-questions",
  "organizational-boundary",
] as const;

const STRUCTURE = [
  "行业里有没有能代表需求的牵头者？",
  "参与各方能不能形成稳定协同？",
] as const;

const RESOURCE = [
  "责任主体想留下多少建设控制权？",
  "有没有持续的资源和人力做运行支撑？",
] as const;

export default function A011Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const structureOn = phase >= 1;
  const resourceOn = phase >= 2;
  const concluded = phase >= 3;

  return (
    <div className={`a11-scene scene-pad a11-phase-${phase}`} data-state={state}>
      <header className="a11-head">
        <p className="a11-kicker">两件事 · 合起来用</p>
        <h2 className="a11-title">四个判断问题：两问结构，两问资源</h2>
      </header>

      <div className="a11-seq">
        <div className="a11-seq-half">
          <span className="a11-seq-step">先用</span>
          <p className="a11-seq-title">行业结构</p>
          <span className="a11-seq-result">决定建设主体</span>
        </div>

        <svg className="a11-seq-arrow" viewBox="0 0 44 28" aria-hidden>
          <path className="a11-seq-line" pathLength="100" d="M2 14 H28" />
          <path className="a11-seq-head" pathLength="100" d="M20 4 L42 14 L20 24" />
        </svg>

        <div className="a11-seq-half">
          <span className="a11-seq-step">再用</span>
          <p className="a11-seq-title">资源与支撑</p>
          <span className="a11-seq-result">决定部署模式</span>
        </div>
      </div>

      <div className="a11-groups">
        <section className="a11-group">
          <p className="a11-group-label">行业结构 · 两问</p>
          <div className="a11-cards">
            {STRUCTURE.map((question, index) => (
              <div
                key={question}
                className={`a11-card${structureOn ? " is-on" : ""}`}
                style={{ "--a11-i": String(index) } as CSSProperties}
              >
                <span className="a11-card-no hero-num">{`0${index + 1}`}</span>
                <p className="a11-card-text">{question}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="a11-group">
          <p className="a11-group-label">资源与支撑 · 两问</p>
          <div className="a11-cards">
            {RESOURCE.map((question, index) => (
              <div
                key={question}
                className={`a11-card${resourceOn ? " is-on" : ""}`}
                style={{ "--a11-i": String(index) } as CSSProperties}
              >
                <span className="a11-card-no hero-num">{`0${index + 3}`}</span>
                <p className="a11-card-text">{question}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className={`a11-take${concluded ? " is-on" : ""}`}>
        <span className="a11-take-mark" aria-hidden />
        <p className="a11-take-lead">
          四个问题只用于<em>组织层面</em>的判断
        </p>
        <span className="a11-take-note">不产出成本或性能排名结论</span>
      </div>
    </div>
  );
}
