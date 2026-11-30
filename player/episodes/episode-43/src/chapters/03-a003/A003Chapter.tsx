import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003Chapter.css";

const states = ["axis-defined", "scope-bounded"] as const;

export default function A003Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const bounded = state === "scope-bounded";

  return (
    <div className="a3-scene scene-pad" data-state={state}>
      <header className="a3-anchor">
        <span className="a3-anchor-mark dot-accent" aria-hidden />
        <span className="a3-anchor-title">建设模式</span>
        <span className="a3-anchor-rule" aria-hidden />
        <span className="a3-anchor-meta">第一件事</span>
      </header>

      <div className="a3-head">
        <p className="a3-kicker">第一件事</p>
        <h2 className="a3-title">谁来牵头建设</h2>
        <p className="a3-sub">这对应的是建设主体，也叫建设模式。</p>
      </div>

      <div className="a3-main">
        <section className="a3-answer">
          <header className="a3-answer-head">
            <span className="a3-answer-tag">它回答</span>
            <span className="a3-answer-names">
              <b>建设主体</b>
              <span className="a3-equals">＝</span>
              <b>建设模式</b>
            </span>
          </header>

          <div className="a3-duties">
            <div className="a3-duty">
              <span className="a3-duty-no hero-num">01</span>
              <p className="a3-duty-text">谁组织建设</p>
            </div>
            <div className="a3-duty">
              <span className="a3-duty-no hero-num">02</span>
              <p className="a3-duty-text">谁去协调整个行业的需求</p>
            </div>
          </div>

          <p className="a3-answer-foot">回答的是：组织与协调</p>
        </section>

        <section className="a3-boundary">
          <span className="a3-void-q" aria-hidden>
            ?
          </span>

          <div className={`a3-void-content${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
            <span className="a3-void-tag">它不回答</span>
            <div className="a3-void-frame">
              <svg className="a3-device" viewBox="0 0 260 220" aria-hidden>
                <g className="a3-device-body">
                  <rect x="66" y="46" width="118" height="148" />
                  <line x1="66" y1="96" x2="184" y2="96" />
                  <line x1="66" y1="146" x2="184" y2="146" />
                  <rect x="82" y="62" width="34" height="10" />
                  <rect x="82" y="112" width="34" height="10" />
                  <rect x="82" y="162" width="34" height="10" />
                  <circle cx="164" cy="67" r="6" />
                  <circle cx="164" cy="117" r="6" />
                  <circle cx="164" cy="167" r="6" />
                </g>
                <g className="a3-pin">
                  <path d="M204 20 a15 15 0 0 1 15 15 c0 13 -15 28 -15 28 s-15 -15 -15 -28 a15 15 0 0 1 15 -15 z" />
                  <circle cx="204" cy="35" r="5" />
                </g>
              </svg>
              <svg className="a3-strike" viewBox="0 0 340 260" preserveAspectRatio="none" aria-hidden>
                <line x1="16" y1="18" x2="324" y2="242" />
              </svg>
            </div>
            <p className="a3-void-label">设备放在哪里</p>
          </div>
        </section>
      </div>

      <div className={`a3-axis${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
        <span className="a3-axis-no hero-num">01</span>
        <svg className="a3-axis-line" viewBox="0 0 1100 40" preserveAspectRatio="none" aria-hidden>
          <path className="a3-axis-main" d="M0 20 H1078" />
          <path className="a3-axis-head" d="M1060 8 L1080 20 L1060 32" />
          <path className="a3-axis-tick" d="M180 12 V28 M640 12 V28" />
        </svg>
        <p className="a3-axis-text">这是本集第一条决策轴线</p>
      </div>
    </div>
  );
}
