import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011.css";

const STATE_BY_STEP = ["checklist-standing"] as const;

const QUESTIONS = [
  {
    no: "Q1",
    topic: "注册与业务数据",
    ask: "是否在正确、安全地维护",
    side: "维护面",
  },
  {
    no: "Q2",
    topic: "核心与行业元数据",
    ask: "是否有更新机制",
    side: "框架面",
  },
  {
    no: "Q3",
    topic: "主数据",
    ask: "是否按核心元数据格式形成，并走上报路径",
    side: "格式面",
  },
  {
    no: "Q4",
    topic: "统计、异常与业务数据",
    ask: "是否按要求同步",
    side: "同步面",
  },
] as const;

export default function A011({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "checklist-standing";

  return (
    <div className="q4-scene scene-pad" data-state={state}>
      <header className="q4-head">
        <p className="q4-kicker">自查 · 数据管没管住</p>
        <h1>四个问题自查数据治理</h1>
      </header>

      <div className="q4-body">
        <ol className="q4-bands" aria-label="四个自查问题">
          {QUESTIONS.map((item, i) => (
            <li
              className="q4-band"
              key={item.no}
              style={{ "--q4-i": String(i) } as CSSProperties}
            >
              <span className="q4-band-no hero-num">{item.no}</span>

              <div className="q4-band-main">
                <p className="q4-band-topic">{item.topic}</p>
                <p className="q4-band-ask">{item.ask}</p>
              </div>

              <span className="q4-band-box" aria-hidden />
            </li>
          ))}
        </ol>

        <aside className="q4-rail" aria-label="四问对应的自查面">
          <span className="q4-rail-spine" aria-hidden />

          <div className="q4-rail-head">
            <span className="q4-rail-tag">自查面</span>
            <p className="q4-rail-lead">治理责任链</p>
          </div>

          <div className="q4-rail-dots">
            {QUESTIONS.map((item, i) => (
              <span
                key={item.no}
                className="q4-rail-dot"
                style={{ "--q4-i": String(i) } as CSSProperties}
              >
                <b>{item.no}</b>
                {item.side}
              </span>
            ))}
          </div>

          <p className="q4-rail-note">
            四问对应治理责任链的自查面，不构成认证或评分
          </p>
        </aside>
      </div>
    </div>
  );
}
