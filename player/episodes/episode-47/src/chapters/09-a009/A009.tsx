import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";

const states = ["gaps-exposed", "self-check-formed"] as const;

const GAPS = [
  { missing: "解析", sentence: "编码找不到数据，成不了一个入口" },
  { missing: "业务管理", sentence: "标识进不了真实流程" },
  { missing: "数据管理", sentence: "记录既难维护也难分析" },
  { missing: "运行监测", sentence: "出了问题没人及时知道" },
] as const;

const CHECKS = [
  { no: "Q1", ask: "对象的身份", answer: "能不能注册维护" },
  { no: "Q2", ask: "标识", answer: "能不能解析到关联数据" },
  { no: "Q3", ask: "业务", answer: "有没有承接方式" },
  { no: "Q4", ask: "记录", answer: "是不是一直在治理" },
  { no: "Q5", ask: "运行状态", answer: "有没有被持续监测反馈" },
] as const;

export default function A009Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const formed = state === "self-check-formed";

  return (
    <div className={`a9-scene scene-pad${formed ? " is-formed" : ""}`}>
      <header className="a9-head">
        <p className="a9-kicker">功能完整性 · 少一环会怎样</p>
        <h1 className="a9-title">少一环，链条就断</h1>
      </header>

      <div className="a9-body">
        <section className="a9-cond" aria-label="只做注册带来的断点">
          <div className="a9-cond-head">
            <span className="a9-cond-tag">条件</span>
            <p className="a9-cond-text">
              只做注册<span className="a9-cond-em">远远不够</span>
            </p>
          </div>

          <div className="a9-gaps">
            {GAPS.map((gap, i) => (
              <article
                key={gap.missing}
                className="a9-gap"
                style={{ "--a9-i": String(i) } as CSSProperties}
              >
                <span className="a9-gap-missing">
                  <span className="a9-gap-minus" aria-hidden>
                    −
                  </span>
                  没有{gap.missing}
                </span>
                <span className="a9-gap-cut" aria-hidden>
                  <i />
                  <i />
                </span>
                <p className="a9-gap-sentence">{gap.sentence}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="a9-key" aria-label="沿五个问题自查功能完整性" aria-hidden={!formed}>
          <div className="a9-key-head">
            <span className="a9-key-tag">自查</span>
            <p className="a9-key-text">沿着五个问题，检查功能全不全</p>
          </div>

          {!formed && (
            <ol className="a9-skeleton" aria-hidden>
              {CHECKS.map((item) => (
                <li key={item.no} className="a9-skel">
                  <span className="a9-skel-no">{item.no}</span>
                  <span className="a9-skel-line" />
                </li>
              ))}
            </ol>
          )}

          <ol className="a9-list">
            {CHECKS.map((item, i) => (
              <li
                key={item.no}
                className="a9-q"
                style={{ "--a9-i": String(i) } as CSSProperties}
              >
                <span className="a9-q-no hero-num">{item.no}</span>
                <span className="a9-q-body">
                  <span className="a9-q-ask">{item.ask}</span>
                  <span className="a9-q-answer">{item.answer}</span>
                </span>
                <span className="a9-q-box" aria-hidden />
              </li>
            ))}
          </ol>
        </section>

        <section className="a9-goal" aria-label="框架来源的边界注记">
          <span className="a9-goal-tag">边界</span>
          <p className="a9-goal-text">这套框架来自职责关系</p>
          <span className="a9-goal-sep" aria-hidden>
            ≠
          </span>
          <p className="a9-goal-off">产品认证清单</p>
        </section>
      </div>
    </div>
  );
}
