import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A007SubmitApprove.css";

const states = [
  "responsibility-handed-off",
  "submit-not-effective",
  "two-nodes-separated",
  "approval-completes",
] as const;

const RAILS = [
  {
    id: "01",
    label: "提交",
    text: "责任从企业交接给平台管理员",
  },
  {
    id: "02",
    label: "边界",
    text: "提交不表示前缀即时生效",
  },
  {
    id: "03",
    label: "两个节点",
    text: "“提交”与“审核通过”是两个必须分开的节点",
  },
  {
    id: "04",
    label: "完成",
    text: "管理员审核信息无误并审核通过，申请才算完成",
  },
] as const;

export default function A007SubmitApprove({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));

  return (
    <div className={`rl-scene scene-pad rl-phase-${phase}`}>
      <header className="rl-head">
        <div className="rl-head-main">
          <p className="rl-kicker">核对完成 · 才正式提交</p>
          <h1 className="rl-title">
            提交与<em>审核通过</em>
          </h1>
        </div>
        <p className="rl-head-note">责任交接</p>
      </header>

      <div className="rule rl-head-rule" />

      <div className="rl-main">
        <figure className="rl-media card">
          <img
            className="rl-media-img"
            src={m002}
            alt="管理员人工核验匿名资料的语境占位图，原始素材待提供"
          />
          <figcaption className="rl-media-caption">
            <span className="rl-media-badge">占位图 · 原图待提供</span>
            <span className="rl-media-note">管理员人工核验匿名资料的语境</span>
          </figcaption>
        </figure>

        <div className="rl-rails">
          <div className="rl-break" aria-hidden>
            ≠
          </div>
          <ol className="rl-list">
            {RAILS.map((rail, i) => (
              <li
                key={rail.id}
                className={`rl-row${phase >= i ? " is-on" : ""}${
                  i === RAILS.length - 1 ? " rl-row--last" : ""
                }`}
                style={{ "--rl-i": String(i) } as CSSProperties}
              >
                <span className="rl-node hero-num">{rail.id}</span>
                <div className="rl-body">
                  <p className="rl-label">{rail.label}</p>
                  <p className="rl-text">{rail.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
