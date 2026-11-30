import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001DeviceOnRoad.css";

const states = [
  "report-chain-anchored",
  "two-questions-raised",
  "two-threads-separated",
  "roles-named",
] as const;

const CHAIN = [
  { index: "01", name: "工业设备", note: "一条业务数据" },
  { index: "02", name: "主动标识载体", note: "数据先交给它" },
  { index: "03", name: "标识服务平台", note: "向上对接" },
  { index: "04", name: "业务云平台", note: "在这一层起作用" },
] as const;

const QUESTIONS = [
  { id: "Q1", kind: "身份", text: "正在跟我通信的，到底是谁？" },
  { id: "Q2", kind: "内容", text: "内容发出去之后，会不会被读走、甚至改掉？" },
] as const;

const ROLES = [
  { id: "SM1", name: "对称加密算法" },
  { id: "SM2", name: "非对称密码算法" },
] as const;

export default function A001DeviceOnRoad({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const questionsOn = phase >= 1;
  const separated = phase >= 2;
  const rolesOn = phase >= 3;

  return (
    <div className={`dr-scene scene-pad dr-phase-${phase}`}>
      <header className="dr-head">
        <div className="dr-head-main">
          <p className="dr-kicker">
            <span className="dr-t0 hero-num">T0</span>
            设想情境 · 通用工业现场
          </p>
          <h1 className="dr-title">
            一条数据上路，<em>先分清两类问题</em>
          </h1>
        </div>
        <div className="dr-head-side">
          <p className="dr-head-tag">上报链 · 数据刚要离开发送方</p>
          <p className="dr-head-note">匿名工业设备 / 一条业务数据</p>
        </div>
      </header>

      <div className="dr-main">
        <figure className="dr-media card">
          <img
            className="dr-media-img"
            src={m001}
            alt="工业设备上报数据的现场图占位，原始现场图待提供"
          />
          <figcaption className="dr-media-caption">
            <span className="dr-media-badge">占位图 · 原图待提供</span>
            <span className="dr-media-note">工业设备上报数据的现场语境</span>
          </figcaption>
        </figure>

        <section className="dr-chain">
          <div className="dr-chain-head">
            <p className="dr-chain-kicker">一条上报链</p>
            <p className="dr-chain-sub">数据往前走：设备、载体、平台，再到业务云平台</p>
          </div>
          <ol className="dr-chain-track">
            {CHAIN.map((node, i) => (
              <li
                key={node.index}
                className="dr-chain-node card"
                style={{ "--dr-i": String(i) } as CSSProperties}
              >
                <span className="dr-chain-idx hero-num">{node.index}</span>
                <span className="dr-chain-name">{node.name}</span>
                <span className="dr-chain-note">{node.note}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className={`dr-questions${questionsOn ? " is-on" : ""}`} aria-hidden={!questionsOn}>
        <div className="dr-question-grid">
          {QUESTIONS.map((question, i) => (
            <article
              key={question.id}
              className={`dr-question card dr-question--${i === 0 ? "identity" : "content"}${
                separated ? " is-separated" : ""
              }`}
            >
              <div className="dr-question-head">
                <span className="dr-question-id">{question.id}</span>
                <span className="dr-question-kind">{question.kind}</span>
              </div>
              <p className="dr-question-text">{question.text}</p>
            </article>
          ))}
        </div>
        <p className={`dr-questions-caption${separated ? " is-on" : ""}`}>
          两件事都叫“安全”，在设计里需要分别考虑
        </p>
      </section>

      <footer className={`dr-roles${rolesOn ? " is-on" : ""}`} aria-hidden={!rolesOn}>
        <div className="dr-roles-lead">
          <p className="dr-roles-kicker">两个角色</p>
          <p className="dr-roles-label">顺着这条上报链，分别放进去看看</p>
        </div>
        <div className="dr-roles-row">
          {ROLES.map((role, i) => (
            <article
              key={role.id}
              className="dr-role card"
              style={{ "--dr-i": String(i) } as CSSProperties}
            >
              <span className="dr-role-id hero-num">{role.id}</span>
              <span className="dr-role-name">{role.name}</span>
            </article>
          ))}
        </div>
      </footer>
    </div>
  );
}
