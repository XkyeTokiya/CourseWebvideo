import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./AccessQuestion.css";

const states = [
  "access-demand-stated",
  "four-questions-raised",
  "question-dominant",
] as const;
type AccessState = (typeof states)[number];

const QUESTIONS = [
  "标识的前缀从哪里来？",
  "该向谁申请？",
  "谁负责审核？",
  "拿到前缀之后标识数据又由谁来管理？",
] as const;

const BATCH = [0, 1, 2, 3, 4, 5] as const;

export default function AccessQuestion({ step }: ChapterStepProps) {
  const state: AccessState = states[step] ?? states[states.length - 1]!;
  const asked = state !== "access-demand-stated";
  const dominant = state === "question-dominant";

  return (
    <div
      className={`aq-scene scene-pad${asked ? " is-asked" : ""}${dominant ? " is-dominant" : ""}`}
    >
      <h1 className="aq-title">三级业务管理系统如何完成前缀申请与注册</h1>

      <section className="aq-brief card">
        <div className="aq-top">
          <figure className="aq-media">
            <img src={m001} alt="会议桌上一双手翻转传感器样件，旁边摊着资料" />
            <figcaption>场景图 · 企业接入准备</figcaption>
          </figure>

          <div className="aq-premise">
            <p className="aq-eyebrow">接入准备</p>
            <div className="aq-premise-row">
              <div className="aq-premise-copy">
                <p className="aq-lead">一家企业</p>
                <p className="aq-main">
                  一批新产品要接入
                  <br />
                  工业互联网标识体系
                </p>
              </div>
              <div className="aq-prefix">
                <span className="aq-prefix-label">标识前缀</span>
                <span className="aq-prefix-slots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="aq-rail">
          <div className="aq-batch">
            <span className="aq-batch-label">待接入批次</span>
            <span className="aq-batch-tiles" aria-hidden="true">
              {BATCH.map((index) => (
                <span
                  className="aq-chip"
                  key={index}
                  style={{ "--aq-c": String(index) } as CSSProperties}
                >
                  <i />
                </span>
              ))}
            </span>
          </div>
          <p className="aq-note">新产品要接入，先得有自己的身份标识</p>
        </div>
      </section>

      <section className="aq-questions" aria-hidden={!asked}>
        <div className="aq-ask-head">
          <p className="aq-q-label">四个问题</p>
          <div className="aq-connector" aria-hidden="true" />
        </div>
        <ol className="aq-q-row">
          {QUESTIONS.map((question, index) => (
            <li
              className="aq-q"
              key={question}
              style={{ "--aq-i": String(index) } as CSSProperties}
            >
              <span className="aq-q-idx hero-num">{`Q${index + 1}`}</span>
              <p className="aq-q-text">{question}</p>
            </li>
          ))}
        </ol>
        <p className="aq-direction">顺着申请过程，看三级业务管理系统之间的分工</p>
      </section>
    </div>
  );
}
