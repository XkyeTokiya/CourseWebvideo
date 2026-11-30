import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A010.css";

const STATE_BY_STEP = [
  "evidence-frame-opened",
  "six-questions-filled",
  "criteria-established",
  "conclusion",
] as const;
type A10State = (typeof STATE_BY_STEP)[number];

const QUESTIONS = [
  { idx: "01", layer: "基础设施", text: "身份与权限" },
  { idx: "02", layer: "网络", text: "安全域与监测" },
  { idx: "03", layer: "应用", text: "主体认证与接口保护" },
  { idx: "04", layer: "数据", text: "从分级分类到安全销毁" },
  { idx: "05", layer: "安全管理", text: "制度、人员、运维与预案" },
  { idx: "06", layer: "机房等承载设施", text: "访问与巡查记录" },
] as const;

const CRITERIA = ["层面完整", "责任清楚", "记录可以回查"] as const;

export default function A010({ step }: ChapterStepProps) {
  const state: A10State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const questionsVisible = state !== "evidence-frame-opened";
  const criteriaVisible = state === "criteria-established" || state === "conclusion";
  const conclusionVisible = state === "conclusion";

  return (
    <div
      className={`ev-scene scene-pad${questionsVisible ? " is-questions" : ""}${
        criteriaVisible ? " is-criteria" : ""
      }${conclusionVisible ? " is-conclusion" : ""}`}
    >
      <header className="ev-head">
        <p className="ev-layer">
          <span className="ev-num hero-num">10</span>
          取证与收束
        </p>
        <h2 className="ev-title">六问取证与收束</h2>
        <span className="ev-head-rule" aria-hidden />
        <p className="ev-head-note">回到安全评审</p>
      </header>

      <div className="ev-main">
        <figure className="ev-media">
          <div className="ev-frame">
            <img
              className="ev-photo"
              src={m004}
              alt="匿名安全评审复盘现场的占位图，正式配图待提供"
            />
            <span className="ev-frame-tag">M004 · 评审复盘现场占位图</span>
            <span className="ev-frame-flag">正式配图待提供</span>
            <span className="ev-frame-cap">回到开头那次安全评审</span>
          </div>
        </figure>

        <section className="ev-rail" aria-hidden={!questionsVisible}>
          <div className="ev-rail-head">
            <p className="ev-rail-title">六问取证框架</p>
            <span className="ev-rail-rule" aria-hidden />
            <p className="ev-rail-note">01 — 06</p>
          </div>

          <ol className="ev-questions">
            {QUESTIONS.map((question, index) => (
              <li
                className="ev-question"
                key={question.idx}
                style={{ "--ev-i": String(index) } as CSSProperties}
              >
                <span className="ev-question-idx">{question.idx}</span>
                <span className="ev-question-layer">{question.layer}</span>
                <span className="ev-question-text">{question.text}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="ev-criteria" aria-hidden={!criteriaVisible}>
        <div className="ev-criteria-head">
          <span className="ev-criteria-label">判断标准</span>
          <p className="ev-criteria-lede">六层各有各的分工，共同支撑节点的安全稳定运行</p>
        </div>
        <div className="ev-criteria-items">
          {CRITERIA.map((item, index) => (
            <span
              className="ev-criteria-item"
              key={item}
              style={{ "--ev-c": String(index) } as CSSProperties}
            >
              {item}
            </span>
          ))}
        </div>
        <p className="ev-boundary">版本边界 · 2021 年导则只明确自建机房的具体要求</p>
      </div>

      <div className="ev-conclusion" aria-hidden={!conclusionVisible}>
        <span className="ev-conclusion-label">最终结论</span>
        <p className="ev-conclusion-text">
          只有把六个层面的防护和管理都留下可查的记录，<b>综合安全防护能力</b>
          才真正检查得了、追责得了
        </p>
      </div>
    </div>
  );
}
