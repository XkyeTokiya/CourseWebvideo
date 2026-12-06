import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/m004.png";
import "./A008Chapter.css";

const states = [
  "exit-established",
  "report-scope-set",
  "sla-meaning-clarified",
  "four-roles-mapped",
  "feedback-links",
  "not-a-scoreboard",
] as const;

const CATEGORIES = [
  { no: "01", name: "运营时长", note: "反映节点在不在持续运行" },
  { no: "02", name: "服务等级协议指标", note: "反映服务双方约定的目标，达没达成" },
  { no: "03", name: "服务维护", note: "记录改进的动作" },
  { no: "04", name: "紧急情况", note: "记录需要重点关注的事件" },
] as const;

export default function A008Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const feedbackOn = state === "feedback-links" || state === "not-a-scoreboard";
  const scoreboardOn = state === "not-a-scoreboard";

  return (
    <div className={`a8-scene scene-pad a8-state-${state}`}>
      <header className="a8-head">
        <p className="a8-kicker mono">月度报备 · 报告定位</p>
        <h1 className="a8-title">每月报备：把状态反馈给国家顶级节点</h1>
      </header>

      <div className="a8-main">
        <figure className="a8-media">
          <div className="a8-media-frame card">
            <img src={m004} alt="俯拍办公桌：一只手掀起摊开的报表纸页，旁有计算器" />
            <span className="a8-media-tag mono">报备语境</span>
          </div>
          <figcaption className="a8-media-cap">
            <span className="a8-media-title">报备准备场景</span>
            <span className="a8-media-note mono">匿名语境示意</span>
          </figcaption>
        </figure>

        <div className="a8-rail">
          <div className="a8-object" aria-hidden={state === "exit-established"}>
            <span className="a8-object-kicker mono">报备对象</span>
            <span className="a8-object-node">二级节点</span>
            <span className="a8-object-link" aria-hidden>
              <span className="a8-object-month mono">每月</span>
              <span className="a8-object-line" />
              <span className="a8-object-arrow" />
            </span>
            <span className="a8-object-node a8-object-node--top">国家顶级节点</span>
          </div>

          <div className="a8-rows">
            {CATEGORIES.map((category, i) => (
              <article
                key={category.no}
                className={`a8-row${i === 1 ? " a8-row--sla" : ""}`}
                style={{ "--a8-i": String(i) } as CSSProperties}
              >
                <div className="a8-card">
                  <span className="a8-card-no mono">{`报备 ${category.no}`}</span>
                  <span className="a8-card-name">{category.name}</span>
                </div>
                <div className="a8-note">
                  <span className="a8-note-line" aria-hidden />
                  <p className="a8-note-text">{category.note}</p>
                </div>
                <span className="a8-ghost-no hero-num" aria-hidden>
                  {category.no}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>

      <footer className="a8-final" aria-hidden={!feedbackOn}>
        <p className="a8-final-text">
          <span className="a8-final-kicker mono">报告连接</span>
          <strong>服务 · 人员 · 制度管理</strong>
        </p>
        <div className="a8-final-verdict" aria-hidden={!scoreboardOn}>
          <svg className="a8-loop" viewBox="0 0 64 64" aria-hidden>
            <path className="a8-loop-line" d="M12 38 C12 14 54 14 54 38" />
            <path className="a8-loop-head" d="M46 30 L54 40 L40 44" />
          </svg>
          <p className="a8-final-good">循环里的反馈</p>
          <span className="a8-final-x" aria-hidden>
            ×
          </span>
          <p className="a8-final-bad">不是绩效榜单</p>
        </div>
      </footer>
    </div>
  );
}
