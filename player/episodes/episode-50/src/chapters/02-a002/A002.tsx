import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const states = [
  "premise-framed",
  "questions-dominant",
  "no-footing",
] as const;
type A002State = (typeof states)[number];

const QUESTIONS = [
  {
    id: "resource",
    tag: "资源",
    text: "节点要用的资源放在哪里？",
  },
  {
    id: "service",
    tag: "服务",
    text: "标识解析相关的服务由谁来承载？",
  },
  {
    id: "management",
    tag: "管理",
    text: "日常管理由谁完成？",
  },
] as const;

export default function A002({ step }: ChapterStepProps) {
  const state: A002State = states[step] ?? states[states.length - 1]!;
  const questions = state !== "premise-framed";
  const noFooting = state === "no-footing";

  return (
    <div
      className={`atq-scene scene-pad${questions ? " is-questions" : ""}${noFooting ? " is-no-footing" : ""}`}
      data-state={state}
    >
      <header className="atq-head">
        <p className="atq-kicker">
          <span className="atq-kicker-mark" aria-hidden />
          选择的前提
        </p>
        <h1 className="atq-title">
          三个归属问题
          <br />
          <em>先想清楚</em>
        </h1>
      </header>

      <section className="atq-field" aria-label="三个归属问题">
        <div className="atq-premise" aria-hidden={questions}>
          <p className="atq-premise-kicker">先别急着选模式</p>
          <p className="atq-premise-no">
            <span className="atq-no" aria-hidden>
              ×
            </span>
            不在哪个模式听起来更省事
          </p>
          <p className="atq-premise-yes">
            而在<span className="atq-three">三个</span>归属问题
          </p>
        </div>

        <div className="atq-hub" aria-hidden={!questions}>
          <span className="atq-hub-word">归属</span>
          <span className="atq-hub-sub">三问</span>
        </div>

        <svg
          className="atq-spokes"
          viewBox="0 0 1700 540"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            className="atq-spoke is-left"
            d="M850 180 C 720 230 480 220 250 270"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="atq-spoke is-mid"
            d="M850 180 V 270"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="atq-spoke is-right"
            d="M850 180 C 980 230 1220 220 1450 270"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="atq-questions" aria-hidden={!questions}>
          {QUESTIONS.map((question) => (
            <article key={question.id} className="atq-q card" data-q={question.id}>
              <span className="atq-q-tag">{question.tag}</span>
              <p className="atq-q-text">{question.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="atq-foot" aria-hidden={!noFooting}>
        <span className="atq-foot-kicker">判断</span>
        <p className="atq-foot-text">
          这三件事想不清楚，选择就<em>没有落脚点</em>
        </p>
      </div>
    </div>
  );
}
