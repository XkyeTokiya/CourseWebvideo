import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./FourStandard.css";

const states = ["click-myth", "four-sources", "standard-complete"] as const;

const CARDS = [
  { key: "环境", ask: "哪来的？" },
  { key: "身份", ask: "哪来的？" },
  { key: "请求数据", ask: "哪来的？" },
  { key: "响应", ask: "凭什么核对？" },
] as const;

const LINKS = [
  "M197 0 L850 58",
  "M612 0 L850 58",
  "M1088 0 L850 58",
  "M1503 0 L850 58",
] as const;

export default function FourStandard({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="fc-scene scene-pad" data-state={state}>
      <header className="fc-head">
        <h1 className="fc-title">
          一次调试算完成的<em>四件事</em>
        </h1>
        <div className="fc-rule rule" />
      </header>

      <div className="fc-myth">
        <span className="fc-myth-cap">看起来</span>
        <span className="fc-send">
          发送
          <i className="fc-send-cursor" aria-hidden="true" />
        </span>
        <span className="fc-neq" aria-hidden="true">≠</span>
        <span className="fc-done">完成</span>
        <span className="fc-myth-strike" aria-hidden="true" />
        <span className="fc-myth-note">点到发送，只说明动作发生了</span>
      </div>

      <div className="fc-cards">
        {CARDS.map((card, index) => (
          <section
            key={card.key}
            className="fc-card card"
            style={{ "--fc-i": index } as CSSProperties}
          >
            <span className="fc-index">0{index + 1}</span>
            <span className="fc-card-key">{card.key}</span>
            <span className="fc-card-ask">{card.ask}</span>
            <span className="fc-card-foot">要能说清来源</span>
            <span className="fc-card-tick" aria-hidden="true">✓</span>
          </section>
        ))}
      </div>

      <svg className="fc-links" viewBox="0 0 1700 64" aria-hidden="true">
        {LINKS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>

      <div className="fc-check">
        <span className="fc-check-seal" aria-hidden="true">✓</span>
        <span>四问汇到一处：<b>说得清</b></span>
      </div>

      <div className="fc-take">
        <span className="fc-take-main">这四样都说得清，这次调试才算完整</span>
        <span className="fc-take-side">判断标准不是有没有点到发送</span>
      </div>
    </div>
  );
}
