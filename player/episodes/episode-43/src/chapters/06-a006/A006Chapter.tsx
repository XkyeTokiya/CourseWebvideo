import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006Chapter.css";

const states = ["distinction-established", "dated-requirement", "responsibility-boundary"] as const;

export default function A006Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stepIndex = states.indexOf(state);
  const dated = stepIndex >= 1;
  const bounded = stepIndex >= 2;

  return (
    <div className="a6-scene scene-pad" data-state={state}>
      <header className="a6-head">
        <div className="a6-head-text">
          <p className="a6-kicker">建设模式 · 责任边界 · 时点口径</p>
          <h2 className="a6-title">责任主体：独立法人单位</h2>
        </div>

        <div className={`a6-stamp${dated ? " is-on" : ""}`} aria-hidden={!dated}>
          <span className="a6-stamp-year hero-num">2021</span>
          <span className="a6-stamp-label">建设导则</span>
        </div>
      </header>

      <div className="a6-cards">
        <section className="a6-card a6-card-collab">
          <span className="a6-card-tag">协同过程</span>
          <h3 className="a6-card-title">牵头协同</h3>
          <svg className="a6-graph" viewBox="0 0 440 210" aria-hidden>
            <g className="a6-graph-group">
              <rect className="a6-graph-frame" x="12" y="34" width="416" height="164" />
              <path className="a6-graph-link" pathLength="100" d="M90 140 H130 M190 140 H230 M290 140 H330" />
            </g>
            <g className="a6-graph-actors">
              <circle cx="60" cy="140" r="30" />
              <circle cx="160" cy="140" r="30" />
              <circle cx="260" cy="140" r="30" />
              <circle cx="360" cy="140" r="30" />
            </g>
          </svg>
        </section>

        <div className="a6-ne">
          <span className="a6-ne-glyph" aria-hidden>
            ≠
          </span>
          <span className="a6-ne-caption">不是同一件事</span>
        </div>

        <section className="a6-card a6-card-subject">
          <span className="a6-card-tag a6-card-tag-green">责任落点</span>
          <h3 className="a6-card-title">最终责任主体</h3>
          <div className={`a6-slot${dated ? " is-filled" : ""}`}>
            <span className="a6-slot-ghost" aria-hidden={dated}>
              ？
            </span>
            <span className="a6-slot-value" aria-hidden={!dated}>
              独立法人单位
            </span>
          </div>
        </section>
      </div>

      <section className={`a6-prov${dated ? " is-on" : ""}`} aria-hidden={!dated}>
        <span className="a6-prov-link" aria-hidden />
        <div className="a6-prov-meta">
          <p className="a6-prov-tag">来源 · 导则口径</p>
          <p className="a6-prov-doc">《工业互联网标识解析二级节点建设导则》</p>
        </div>

        <div className="a6-prov-quote">
          <p className="a6-prov-line">
            2021 年导则口径：责任主体应是<em>独立法人单位</em>
          </p>
        </div>
      </section>

      <section className={`a6-bound${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
        <span className="a6-bound-tag">判断边界</span>
        <p className="a6-bound-lead">
          多方可以协作建设，但<em>最终责任主体</em>要明确
        </p>
        <span className="a6-bound-note">该要求只作 2021 年历史导则口径</span>
      </section>
    </div>
  );
}
