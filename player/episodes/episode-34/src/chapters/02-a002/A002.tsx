import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const states = ["term-revealed", "positioning-stated", "mechanism-question-dominant"] as const;

export default function A002({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const positioningOn = phase >= 1;
  const questionOn = phase >= 2;

  return (
    <div className={`tm-scene scene-pad tm-phase-${phase}`}>
      <header className="tm-head">
        <h1 className="tm-title">答案，藏在一个词里</h1>
      </header>

      <div className="tm-stage">
        <article className="tm-term">
          <span className="tm-term-tag">术语</span>
          <p className="tm-term-cn">射频识别</p>
          <p className="tm-term-en">（Radio Frequency Identification，简称 RFID）</p>
          <span className="tm-term-accent" aria-hidden>
            RFID
          </span>
        </article>

        <span className="tm-connector" aria-hidden>
          <span className="tm-connector-fill" />
        </span>

        <article
          className={`tm-position${positioningOn ? " is-on" : ""}`}
          aria-hidden={!positioningOn}
        >
          <span className="tm-position-tag">定位</span>
          <p className="tm-position-text">
            一种<em>非接触式</em>自动识别技术
          </p>
        </article>

        <span className="tm-connector" aria-hidden>
          <span className="tm-connector-fill" />
        </span>

        <article
          className={`tm-question${questionOn ? " is-on" : ""}`}
          aria-hidden={!questionOn}
        >
          <span className="tm-question-mark" aria-hidden>
            ?
          </span>
          <div className="tm-question-copy">
            <p className="tm-question-text">它靠什么做到非接触识别？</p>
            <span className="tm-question-sub">我们一步步看</span>
          </div>
        </article>
      </div>
    </div>
  );
}
