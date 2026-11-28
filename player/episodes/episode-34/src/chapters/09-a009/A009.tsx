import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";

const states = ["data-handed-over", "chain-complete", "result-from-tag"] as const;

export default function A009({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const chainOn = phase >= 1;
  const thesisOn = phase >= 2;

  return (
    <div className={`dl-scene scene-pad dl-phase-${phase}`}>
      <header className="dl-head">
        <h1 className="dl-title">数据交到哪里，结果从哪来</h1>
      </header>

      <div className="dl-body">
        <section className="dl-left">
          <span className="dl-side-tag">数据交接</span>
          <div className="dl-chain">
            <article className="dl-step">
              <span className="dl-step-index">01</span>
              <p className="dl-step-text">读写器拿到数据</p>
            </article>
            <span className="dl-arrow" aria-hidden>
              ↓
            </span>
            <article className="dl-step">
              <span className="dl-step-index">02</span>
              <p className="dl-step-text">交给连接的计算机或控制系统</p>
            </article>
            <span className="dl-arrow" aria-hidden>
              ↓
            </span>
            <article className="dl-step">
              <span className="dl-step-index">03</span>
              <p className="dl-step-text">完成读取、传输和处理</p>
            </article>
          </div>
        </section>

        <section className={`dl-right${chainOn ? " is-on" : ""}`} aria-hidden={!chainOn}>
          <span className="dl-side-tag is-process">完整识别</span>
          <div className="dl-elements">
            <span className="dl-element">对象</span>
            <span className="dl-element">标签</span>
            <span className="dl-element">读写器</span>
            <span className="dl-element">计算机系统</span>
          </div>
          <div className="dl-bracket" aria-hidden>
            <span className="dl-bracket-line" />
            <span className="dl-bracket-label">连成一次完整的识别</span>
          </div>
        </section>
      </div>

      <div className={`dl-thesis${thesisOn ? " is-on" : ""}`} aria-hidden={!thesisOn}>
        <span className="dl-thesis-tag">结果来源</span>
        <p className="dl-thesis-text">
          识别结果来自对象身上携带的标签，不是系统凭空判断。
        </p>
      </div>
    </div>
  );
}
