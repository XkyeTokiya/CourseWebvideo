import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const states = [
  "resources-listed",
  "requirements-added",
  "ongoing-burden",
  "responsibility-affirmed",
] as const;
type A004State = (typeof states)[number];

const RESOURCES = [
  { id: "bandwidth", label: "带宽" },
  { id: "storage", label: "存储" },
  { id: "compute", label: "计算" },
] as const;

const GROWTH = [
  "带宽跟不跟得上？",
  "存储够不够扩？",
  "计算能不能顶上去？",
] as const;

function ResourceGlyph({ kind }: { kind: string }) {
  if (kind === "bandwidth") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden>
        <path d="M5 20 Q10 11 15 20 T25 20" className="rsc-glyph-stroke" />
        <path d="M5 25 Q10 16 15 25 T25 25" className="rsc-glyph-stroke is-soft" />
      </svg>
    );
  }
  if (kind === "storage") {
    return (
      <svg viewBox="0 0 32 32" aria-hidden>
        <rect x="6" y="7" width="20" height="6" rx="2" className="rsc-glyph-fill" />
        <rect x="6" y="15" width="20" height="6" rx="2" className="rsc-glyph-fill" />
        <rect x="6" y="23" width="20" height="4" rx="2" className="rsc-glyph-fill is-soft" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden>
      <rect x="8" y="8" width="16" height="16" rx="2" className="rsc-glyph-fill" />
      <path d="M12 4v4M20 4v4M12 24v4M20 24v4M4 12h4M4 20h4M24 12h4M24 20h4" className="rsc-glyph-stroke" />
      <rect x="13" y="13" width="6" height="6" className="rsc-glyph-fill is-soft" />
    </svg>
  );
}

export default function A004({ step }: ChapterStepProps) {
  const state: A004State = states[step] ?? states[states.length - 1]!;
  const requirements = state !== "resources-listed";
  const cardTwo = state === "ongoing-burden" || state === "responsibility-affirmed";
  const cardThree = state === "responsibility-affirmed";

  return (
    <div
      className={`rsc-scene scene-pad${requirements ? " is-requirements" : ""}${cardTwo ? " is-card2" : ""}${cardThree ? " is-card3" : ""}`}
      data-state={state}
    >
      <header className="rsc-head">
        <p className="rsc-kicker">
          <span className="rsc-kicker-mark" aria-hidden />
          先讲自建模式
        </p>
        <h1 className="rsc-title">
          自建：资源与
          <br />
          <em>持续建设责任</em>
        </h1>
      </header>

      <div className="rsc-cards">
        <article className="rsc-card card" data-card="resources">
          <div className="rsc-card-top">
            <span className="rsc-num hero-num">01</span>
            <span className="rsc-tag">自有资源</span>
          </div>
          <h2 className="rsc-card-title">带宽、存储、计算</h2>

          <div className="rsc-rack">
            {RESOURCES.map((resource) => (
              <div key={resource.id} className="rsc-row">
                <span className="rsc-glyph">
                  <ResourceGlyph kind={resource.id} />
                </span>
                <span className="rsc-row-label">{resource.label}</span>
                <span className="rsc-row-mark" aria-hidden />
              </div>
            ))}
          </div>

          <div className="rsc-req" aria-hidden={!requirements}>
            <p className="rsc-req-kicker">不是够用就行</p>
            <ul className="rsc-req-list">
              <li>满足未来一定时期的业务发展需求</li>
              <li>支持弹性扩展</li>
            </ul>
          </div>
        </article>

        <article
          className={`rsc-card card${cardTwo ? "" : " is-ghost"}`}
          data-card="direction"
        >
          <span className="rsc-ghosttag" aria-hidden>
            资源账 · 待展开
          </span>
          <div className="rsc-card-inner" aria-hidden={!cardTwo}>
            <div className="rsc-card-top">
              <span className="rsc-num hero-num">02</span>
              <span className="rsc-tag">要求方向</span>
            </div>
            <h2 className="rsc-card-title">方向性要求</h2>
            <p className="rsc-direction">
              <span className="rsc-cross" aria-hidden>
                ×
              </span>
              不是某个具体的数字
            </p>

            <div className="rsc-growth" aria-label="业务增长时要持续面对的三个问题">
              <span className="rsc-growth-axis" aria-hidden />
              {GROWTH.map((question, index) => (
                <div
                  key={question}
                  className="rsc-growth-row"
                  style={{ "--rsc-i": String(index) } as CSSProperties}
                >
                  <span className="rsc-growth-dot" aria-hidden />
                  <span>{question}</span>
                </div>
              ))}
            </div>
            <p className="rsc-growth-caption">业务增长时，自建要持续面对</p>
          </div>
        </article>

        <article
          className={`rsc-card card${cardThree ? "" : " is-ghost"}`}
          data-card="responsibility"
        >
          <span className="rsc-ghosttag" aria-hidden>
            资源账 · 待展开
          </span>
          <div className="rsc-card-inner" aria-hidden={!cardThree}>
            <div className="rsc-card-top">
              <span className="rsc-num hero-num">03</span>
              <span className="rsc-tag">持续责任</span>
            </div>
            <h2 className="rsc-card-title">资源上的安排</h2>

            <div className="rsc-stamp" aria-hidden>
              <span className="rsc-stamp-word">持续建设</span>
              <span className="rsc-stamp-sub">责任</span>
            </div>

            <p className="rsc-not">
              <span className="rsc-cross" aria-hidden>
                ×
              </span>
              不是装个软件那么简单
            </p>
            <p className="rsc-closing">
              自建，是一份资源上的安排，
              <br />
              也是一份持续建设的责任。
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
