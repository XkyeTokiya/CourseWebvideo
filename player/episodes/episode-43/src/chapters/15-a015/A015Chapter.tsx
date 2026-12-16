import { Fragment, type CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A015Chapter.css";

const states = ["question-order", "judgment-complete"] as const;

type SceneState = (typeof states)[number];

const viewByState: Record<
  SceneState,
  { division: boolean; conclusion: boolean }
> = {
  "question-order": { division: false, conclusion: false },
  "judgment-complete": { division: true, conclusion: true },
};

const QUESTIONS = [
  { no: "01", tag: "先问", text: "行业里有没有能承担责任的牵头者" },
  { no: "02", tag: "再问", text: "责任主体有没有资源和能力把它支撑起来" },
] as const;

function SynergyGlyph() {
  return (
    <svg className="a15-glyph" viewBox="0 0 200 96" aria-hidden>
      <path className="a15-glyph-link" pathLength="100" d="M100 34 V 22" />
      <path className="a15-glyph-link" pathLength="100" d="M90 62 L 34 76" />
      <path className="a15-glyph-link" pathLength="100" d="M110 62 L 166 76" />
      <rect className="a15-glyph-sat" x="89" y="2" width="22" height="22" />
      <rect className="a15-glyph-sat" x="16" y="70" width="22" height="22" />
      <rect className="a15-glyph-sat" x="162" y="70" width="22" height="22" />
      <rect className="a15-glyph-hub" x="86" y="34" width="28" height="28" />
    </svg>
  );
}

function LandingGlyph() {
  return (
    <svg className="a15-glyph" viewBox="0 0 200 96" aria-hidden>
      <path className="a15-landing-arrow" pathLength="100" d="M100 2 V 16" />
      <path className="a15-landing-arrow" pathLength="100" d="M90 12 L100 22 L110 12" />
      <g className="a15-landing-block-group">
        <rect className="a15-landing-block" x="64" y="26" width="72" height="46" />
        <rect className="a15-landing-core" x="88" y="40" width="24" height="18" />
      </g>
      <path className="a15-landing-ground" d="M14 84 H186" />
    </svg>
  );
}

export default function A015Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const view = viewByState[state];

  return (
    <div className="a15-scene scene-pad" data-state={state}>
      <header className="a15-head">
        <p className="a15-kicker">两条线的共同规律</p>
        <h2 className="a15-title">共同规律：先问牵头者，再问支撑能力</h2>
      </header>

      <section className="a15-principle">
        <header className="a15-principle-head">
          <span className="a15-principle-mark" aria-hidden />
          <span className="a15-principle-tag">共同的问题顺序</span>
        </header>

        <div className="a15-flow">
          {QUESTIONS.map((question, index) => (
            <Fragment key={question.no}>
              {index > 0 && (
                <svg className="a15-flow-arrow" viewBox="0 0 100 28" aria-hidden>
                  <path className="a15-flow-line" pathLength="100" d="M2 14 H78" />
                  <path
                    className="a15-flow-head"
                    pathLength="100"
                    d="M66 4 L94 14 L66 24"
                  />
                </svg>
              )}
              <div
                className="a15-question"
                style={{ "--a15-i": String(index) } as CSSProperties}
              >
                <span className="a15-q-no hero-num">{question.no}</span>
                <div className="a15-q-body">
                  <span className="a15-q-tag">{question.tag}</span>
                  <p className="a15-q-text">{question.text}</p>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <div className="a15-division">
        <section
          className={`a15-card a15-card-synergy${view.division ? " is-on" : ""}`}
        >
          <div className="a15-ghost" aria-hidden={view.division}>
            <span className="a15-ghost-box" />
            <span className="a15-ghost-bar" />
            <span className="a15-ghost-bar a15-ghost-bar-short" />
          </div>
          <div className="a15-card-body" aria-hidden={!view.division}>
            <span className="a15-card-tag">第一问 · 牵头者</span>
            <SynergyGlyph />
            <h3 className="a15-card-word">管协同</h3>
          </div>
        </section>

        <div className="a15-center">
          <span
            className={`a15-neq${view.division ? " is-on" : ""}`}
            aria-hidden={!view.division}
          >
            ≠
          </span>
          <p
            className={`a15-between${view.division ? " is-on" : ""}`}
            aria-hidden={!view.division}
          >
            谁也不能替代谁
          </p>
        </div>

        <section
          className={`a15-card a15-card-landing${view.division ? " is-on" : ""}`}
        >
          <div className="a15-ghost" aria-hidden={view.division}>
            <span className="a15-ghost-box" />
            <span className="a15-ghost-bar" />
            <span className="a15-ghost-bar a15-ghost-bar-short" />
          </div>
          <div className="a15-card-body" aria-hidden={!view.division}>
            <span className="a15-card-tag">第二问 · 支撑能力</span>
            <LandingGlyph />
            <h3 className="a15-card-word">管落地</h3>
          </div>
        </section>
      </div>

      <div className={`a15-converge${view.conclusion ? " is-on" : ""}`} aria-hidden>
        <svg viewBox="0 0 1700 46">
          <path
            className="a15-conv-line"
            pathLength="100"
            d="M364 0 C 364 22 620 20 844 36"
          />
          <path
            className="a15-conv-line"
            pathLength="100"
            d="M1336 0 C 1336 22 1080 20 856 36"
          />
          <path className="a15-conv-head" pathLength="100" d="M838 26 L850 40 L862 26" />
        </svg>
      </div>

      <div className={`a15-conclusion${view.conclusion ? " is-on" : ""}`}>
        <div className="a15-conclusion-ghost" aria-hidden={view.conclusion}>
          <span className="a15-conclusion-ghost-line" />
        </div>

        <div className="a15-conclusion-body" aria-hidden={!view.conclusion}>
          <svg className="a15-merge" viewBox="0 0 80 46" aria-hidden>
            <path
              className="a15-merge-a"
              pathLength="100"
              d="M4 8 C 4 22 22 22 38 23"
            />
            <path
              className="a15-merge-b"
              pathLength="100"
              d="M4 38 C 4 24 22 24 38 23"
            />
            <path className="a15-merge-one" pathLength="100" d="M38 23 H72" />
            <rect className="a15-merge-node" x="68" y="16" width="14" height="14" />
          </svg>
          <span className="a15-conclusion-tag">完整判断</span>
          <p className="a15-conclusion-text">合起来才是一份完整的建设判断</p>
        </div>
      </div>
    </div>
  );
}
