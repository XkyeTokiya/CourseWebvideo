import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ActiveBoundary.css";

const stateByStep = ["capability-attributed", "registration-boundary-set"] as const;

export default function ActiveBoundary({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`ab-scene scene-pad is-${state}`}>
      <header className="ab-header">
        <p className="ab-kicker">校正 · “主动”两个字的边界</p>
        <h1 className="ab-title">“主动”不等于完整联网，也不等于已注册</h1>
      </header>

      <div className="ab-stack">
        <section className="ab-band">
          <p className="ab-band-label">
            <span className="ab-band-no hero-num">01</span>
            条件
          </p>
          <div className="ab-band-body">
            <p className="ab-band-name">主动能力</p>
            <p className="ab-band-line">载体或其应用，具备主动发起通信请求的能力。</p>
          </div>
          <div className="ab-band-mark">
            <span className="ab-chip is-green">能力</span>
            <span className="ab-mark-note">发起请求</span>
          </div>
        </section>

        <section className="ab-band">
          <p className="ab-band-label">
            <span className="ab-band-no hero-num">02</span>
            关键
          </p>
          <div className="ab-band-body">
            <p className="ab-band-name">联网承载</p>
            <p className="ab-band-line">具体联网承载，可能由所在终端提供。</p>
            <div className="ab-split" aria-hidden="true">
              <span className="ab-split-node">载体</span>
              <span className="ab-split-link" />
              <span className="ab-split-node is-terminal">终端 · 联网承载</span>
            </div>
          </div>
          <div className="ab-band-mark">
            <span className="ab-chip">分工</span>
            <span className="ab-mark-note">不是载体全包</span>
          </div>
        </section>

        <section className="ab-band ab-band-boundary">
          <p className="ab-band-label">
            <span className="ab-band-no hero-num">03</span>
            边界
          </p>
          <div className="ab-band-body">
            <div className="ab-inequality">
              <span className="ab-ineq-side">主动发起连接</span>
              <span className="ab-ineq-sign" aria-hidden="true">
                ≠
              </span>
              <span className="ab-ineq-side">完成标识注册</span>
            </div>
            <p className="ab-exact">主动能力 ≠ 已完成标识注册</p>
          </div>
          <div className="ab-band-mark">
            <span className="ab-chip is-clay">两件事</span>
            <span className="ab-mark-note">注册状态另算</span>
          </div>
        </section>
      </div>
    </div>
  );
}
