import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007BeyondConfidentiality.css";

const states = [
  "confidentiality-bounded",
  "integrity-mechanisms-added",
  "semantics-aligned",
] as const;

const MECHS = ["数字签名", "消息认证码", "认证加密"] as const;

export default function A007BeyondConfidentiality({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const mechanisms = phase >= 1;
  const aligned = phase >= 2;

  return (
    <div className={`ic-scene scene-pad ic-phase-${phase}`}>
      <header className="ic-head">
        <div className="ic-head-main">
          <p className="ic-kicker">A007 · 加密与完整性</p>
          <h1 className="ic-title">机密性之外</h1>
        </div>
        <div className="ic-head-side">
          <p className="ic-head-tag">加密保护内容，不等于证明内容没被改动</p>
          <p className="ic-head-note">完整性 / 来源真实性需要相应机制</p>
        </div>
      </header>

      <section className="ic-cond">
        <article className="ic-claim ic-claim--ok card">
          <div className="ic-claim-head">
            <span className="ic-claim-label">加密能覆盖</span>
            <span className="ic-claim-mark">✓</span>
          </div>
          <p className="ic-claim-text">内容不被未授权者读懂</p>
          <div className="ic-bar is-full" aria-hidden />
        </article>

        <article className="ic-claim ic-claim--gap card">
          <div className="ic-claim-head">
            <span className="ic-claim-label is-gap">加密不自动覆盖</span>
            <span className="ic-claim-mark is-danger">×</span>
          </div>
          <p className="ic-claim-text">但加密本身不自动证明内容没有被改动</p>
          <div className="ic-bar is-empty" aria-hidden />
        </article>
      </section>

      <section className="ic-key" aria-hidden={!mechanisms}>
        <div className="ic-key-head">
          <span className="ic-key-label">还需要</span>
          <span className="ic-key-note">完整性和来源真实性，需要适当机制</span>
        </div>
        <div className="ic-mech-row">
          {MECHS.map((mech, i) => (
            <span key={mech} className="ic-mech">
              <b>{`0${i + 1}`}</b>
              {mech}
            </span>
          ))}
        </div>
        <p className="ic-key-foot">具体采用哪种，要看方案；SM2 数字签名是其中一种可用手段</p>
      </section>

      <footer className="ic-goal" aria-hidden={!aligned}>
        <div className="ic-goal-row">
          <div className="ic-map">
            <span className="ic-map-key">安全认证</span>
            <span className="ic-map-eq">更接近</span>
            <span className="ic-map-val">身份和信任的建立</span>
          </div>
          <div className="ic-map">
            <span className="ic-map-key">数据传输</span>
            <span className="ic-map-eq">更接近</span>
            <span className="ic-map-val">数据的安全传送</span>
          </div>
        </div>
        <p className="ic-goal-note">这只是一种语义上的对应，不是说某一种算法只能出现在某一个模块里</p>
      </footer>
    </div>
  );
}
