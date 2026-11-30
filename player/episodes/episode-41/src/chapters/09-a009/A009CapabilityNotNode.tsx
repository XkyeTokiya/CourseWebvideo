import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A009CapabilityNotNode.css";

const states = ["role-not-node", "capability-attached"] as const;

const ISSUES = [
  { index: "01", text: "不是新的业务节点" },
  { index: "02", text: "不能替代业务平台的中心数据库" },
  { index: "03", text: "也不会凭空生成数据" },
] as const;

const CAPABILITIES = ["保护内容", "确认身份"] as const;

export default function A009CapabilityNotNode({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const attached = state === "capability-attached";

  return (
    <div className={`cap-scene scene-pad${attached ? " is-attached" : ""}`}>
      <header className="cap-head">
        <div className="cap-head-main">
          <p className="cap-kicker">A009 · 能力与节点</p>
          <h1 className="cap-title">能力不是节点</h1>
        </div>
        <div className="cap-head-side">
          <p className="cap-head-tag">角色 ≠ 业务对象</p>
          <p className="cap-head-note">能力贴回职责旁边</p>
        </div>
      </header>

      <div className="cap-body">
        <section className="cap-left">
          <div className="cap-left-head">
            <span className="cap-left-kicker">先拉回来</span>
            <p className="cap-left-text">SM1 和 SM2 在服务链里是安全能力的角色</p>
          </div>

          <div className="cap-issues">
            {ISSUES.map((issue) => (
              <article key={issue.index} className="cap-issue card">
                <div className="cap-issue-head">
                  <span className="cap-issue-idx hero-num">{issue.index}</span>
                  <span className="cap-issue-mark">×</span>
                </div>
                <p className="cap-issue-text">{issue.text}</p>
              </article>
            ))}

            <article className="cap-attach card" aria-hidden={!attached}>
              <div className="cap-attach-head">
                <span className="cap-attach-idx hero-num">04</span>
                <span className="cap-attach-mark">=</span>
              </div>
              <p className="cap-attach-title">把能力贴回职责旁边</p>
              <div className="cap-chips">
                {CAPABILITIES.map((capability) => (
                  <span key={capability}>{capability}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <figure className="cap-media card">
          <img
            className="cap-media-img"
            src={m003}
            alt="安全能力附着在业务现场旁的图占位，原始现场图待提供"
          />
          <figcaption className="cap-media-caption">
            <span className="cap-media-badge">占位图 · 原图待提供</span>
            <span className="cap-media-note">安全能力附着在业务现场旁</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
