import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const states = ["premise-set", "question-raised", "clue-converged"] as const;
type A002State = (typeof states)[number];

const ROLES = [
  { key: "top", name: "国家顶级节点" },
  { key: "cloud", name: "业务云平台" },
  { key: "platform", name: "标识服务平台" },
  { key: "carrier", name: "主动标识载体" },
  { key: "terminal", name: "终端设备层" },
] as const;

const NEEDS = ["身份证明", "安全传输", "按标识查询"] as const;

const QUESTIONS = [
  { id: "Q1", text: "各自干什么？", sub: "五类角色 · 各管一段" },
  { id: "Q2", text: "怎么流动、配合？", sub: "数据和请求 · 层与层之间" },
] as const;

export default function A002Chapter({ step }: ChapterStepProps) {
  const state: A002State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const questionsOn = stateIndex >= 1;
  const clueOn = stateIndex >= 2;

  return (
    <div className={`a2-scene scene-pad is-${state}`}>
      <header className="a2-head">
        <p className="a2-kicker">现场之后 · 分工问题</p>
        <h1 className="a2-title">
          这套架构<em>回答什么？</em>
        </h1>
      </header>

      <div className="a2-main">
        <section className={`a2-tower${questionsOn ? " is-open" : ""}`} aria-label="服务架构中的五类角色">
          <ol className="a2-roles">
            {ROLES.map((role, i) => {
              const fromBottom = ROLES.length - 1 - i;
              const revealed = role.key === "terminal" || questionsOn;
              return (
                <li
                  key={role.key}
                  className={`a2-role${revealed ? " is-on" : ""}${
                    role.key === "terminal" ? " is-terminal" : ""
                  }`}
                  style={{ "--a2-i": String(fromBottom) } as CSSProperties}
                >
                  <span className="a2-role-mark" aria-hidden />
                  <span className="a2-role-name">{role.name}</span>
                  {role.key === "terminal" ? (
                    <span className="a2-role-tag">只管采集</span>
                  ) : (
                    <span className="a2-role-q">？</span>
                  )}
                </li>
              );
            })}
          </ol>

          <div className={`a2-packets${questionsOn ? " is-off" : ""}`} aria-hidden>
            {NEEDS.map((need, i) => (
              <span
                key={need}
                className="a2-packet"
                style={{ "--a2-p": String(i) } as CSSProperties}
              >
                {need}
              </span>
            ))}
          </div>

        </section>

        <aside className="a2-rail">
          <div className={`a2-premise card${questionsOn ? " is-weak" : ""}`}>
            <p className="a2-premise-kicker">前提</p>
            <p className="a2-premise-text">
              一台只管采集的终端，<em>接不住</em>后面的事
            </p>
            <ul className="a2-needs" aria-label="采集之后的几件事">
              {NEEDS.map((need) => (
                <li key={need}>{need}</li>
              ))}
            </ul>
            <p className="a2-premise-foot">需要不同角色分工接手</p>
          </div>

          <div className={`a2-questions${questionsOn ? " is-on" : ""}`}>
            {QUESTIONS.map((question) => (
              <div key={question.id} className="a2-question card">
                <span className="a2-question-id hero-num">{question.id}</span>
                <p className="a2-question-text">{question.text}</p>
                <p className="a2-question-sub">{question.sub}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <div className={`a2-clue${clueOn ? " is-on" : ""}`} aria-hidden={!clueOn}>
        <span className="a2-clue-tag">本集线索</span>
        <p className="a2-clue-text">
          感知现场与身份可信<em>分开安排</em>，再用层层协作连起来
        </p>
        <span className="a2-clue-note">顺着这条线索，一层一层讲清楚</span>
      </div>
    </div>
  );
}
