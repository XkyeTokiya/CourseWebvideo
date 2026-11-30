import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003CallGate.css";

const states = ["token-gate-and-call", "identity-link-established"] as const;
type CgState = (typeof states)[number];

export default function A003CallGate({ step }: ChapterStepProps) {
  const state: CgState = states[step] ?? states[states.length - 1]!;
  const linked = state === "identity-link-established";

  return (
    <div className={`cg-scene scene-pad${linked ? " is-linked" : ""}`}>
      <header className="cg-head">
        <p className="cg-kicker">身份环节</p>
        <h1 className="cg-title">先取得调用资格</h1>
      </header>

      <div className="cg-flow">
        <section className="cg-node cg-app card">
          <p className="cg-node-kicker">调用方</p>
          <p className="cg-node-name">接入应用</p>
          <p className="cg-node-sub">要调用标识相关接口</p>
        </section>

        <div className="cg-gate">
          <div className="cg-gate-head">
            <span className="cg-gate-kicker">IDHub 标准接口</span>
            <span className="cg-gate-title">身份认证</span>
          </div>
          <div className="cg-gate-body">
            <span className="cg-door cg-door-l" aria-hidden="true" />
            <span className="cg-door cg-door-r" aria-hidden="true" />
            <span className="cg-gate-core">
              <span className="cg-gate-label">应用获取令牌</span>
            </span>
          </div>
          <p className="cg-gate-foot">取得资格后，才进入调用</p>
        </div>

        <section className="cg-node cg-ops card">
          <p className="cg-node-kicker">标识操作</p>
          <p className="cg-node-name">标识相关接口</p>
          <p className="cg-node-sub">携带令牌调用</p>
        </section>

        <svg className="cg-path" viewBox="0 0 1700 410" aria-hidden="true">
          <path className="cg-path-base" d="M380 205 H610 M1090 205 H1320" />
          <path className="cg-path-live" d="M850 205 H1320" />
        </svg>

        <span className="cg-token-fly" aria-hidden="true">
          令牌
        </span>
      </div>

      <div className="cg-goal" aria-hidden={!linked}>
        <span className="cg-goal-rail" aria-hidden="true" />
        <span className="cg-goal-stub cg-goal-stub-l" aria-hidden="true" />
        <span className="cg-goal-stub cg-goal-stub-r" aria-hidden="true" />
        <div className="cg-goal-copy">
          <p className="cg-goal-kicker">目标</p>
          <p className="cg-goal-hero">明确的身份环节</p>
          <p className="cg-goal-sub">接入应用与标识操作之间</p>
        </div>
      </div>
    </div>
  );
}
