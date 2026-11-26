import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003Sm1RoleEntry.css";

const states = [
  "role-lens-established",
  "sm1-role-defined",
  "confidentiality-centered",
] as const;

const ENVS = ["传输", "存储"] as const;

export default function A003Sm1RoleEntry({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const roleDefined = phase >= 1;
  const centered = phase >= 2;

  return (
    <div className={`ro-scene scene-pad ro-phase-${phase}`}>
      <header className="ro-head">
        <div className="ro-head-main">
          <p className="ro-kicker">A003 · 角色入口</p>
          <h1 className="ro-title">SM1 的角色入口</h1>
        </div>
        <div className={`ro-names${roleDefined ? " is-focused" : ""}`}>
          <span className="ro-name ro-name--sm1">SM1</span>
          <span className="ro-name ro-name--sm2">SM2</span>
          <p className="ro-names-note">名字只是入口：价值在看清它靠近哪一类职责</p>
        </div>
      </header>

      <div className="ro-body">
        <section className="ro-col ro-col--left">
          <div className="ro-col-head">
            <span className="ro-col-idx">01</span>
            <span className="ro-col-name">角色定位</span>
            <span className="ro-col-sub">它是哪一类角色</span>
          </div>
          <div className="ro-left-body">
            <div className={`ro-plate card${roleDefined ? " is-defined" : ""}`}>
              <span className="ro-plate-id hero-num">SM1</span>
              <span className="ro-plate-kind">角色入口</span>
            </div>
            <div className="ro-def-block" aria-hidden={!roleDefined}>
              <p className="ro-def">SM1 是国密对称加密算法，主要用于数据加密</p>
              <span className="ro-role-tag">数据内容保护角色</span>
            </div>
          </div>
        </section>

        <section className="ro-col ro-col--right">
          <div className="ro-col-head">
            <span className="ro-col-idx">02</span>
            <span className="ro-col-name">观察入口</span>
            <span className="ro-col-sub">从哪儿看它</span>
          </div>
          <div className="ro-look">
            <p className="ro-cue" aria-hidden={!centered}>
              盯着数据本身
            </p>
            <div className="ro-look-row">
              <div className="ro-observe-left">
                <div className={`ro-data-wrap${centered ? " is-lit" : ""}`}>
                  <span className={`ro-ring-tag${centered ? " is-on" : ""}`} aria-hidden={!centered}>
                    机密性
                  </span>
                  <div className="ro-data card">
                    <span className="ro-data-label">一条内容</span>
                    <p className="ro-data-title" aria-hidden={!centered}>
                      内容已经定下来，准备发送
                    </p>
                    <span className="ro-data-line" style={{ width: "84%" }} />
                    <span className="ro-data-line" style={{ width: "62%" }} />
                    <span className="ro-data-line" style={{ width: "72%" }} />
                  </div>
                  <span className={`ro-ring${centered ? " is-on" : ""}`} aria-hidden />
                </div>
                <div className="ro-envs" aria-hidden={!centered}>
                  {ENVS.map((env) => (
                    <span key={env} className="ro-env">
                      {env}
                    </span>
                  ))}
                </div>
              </div>

              <div className="ro-risk" aria-hidden={!centered}>
                <div className="ro-risk-main">
                  <span className="ro-risk-cross" aria-hidden>
                    ×
                  </span>
                  <span className="ro-risk-line" aria-hidden />
                  <span className="ro-risk-tag">无关的人</span>
                </div>
                <span className="ro-risk-note">读走风险</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="ro-thesis" aria-hidden={!centered}>
        <span className="ro-thesis-tag">SM1</span>
        <p className="ro-thesis-text">把数据内容保护起来</p>
        <span className="ro-thesis-sub">传输和存储环节的机密性</span>
      </footer>
    </div>
  );
}
