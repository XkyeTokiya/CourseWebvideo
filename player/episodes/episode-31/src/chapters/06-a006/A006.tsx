import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";

/* a006 · A-page A006 — linear-steps-to-result
   outline: S-A006 / ordered-progression
   steps: 1 enterprise-queried · 2 data-arrived · 3 handed-back-to-app
          4 return-route-traced · 5 cached-for-reuse
   重构：去程走上方正交回路，回程走下方长轨；两类回程用虚线地址支路区分 */
const stateByStep = [
  "enterprise-queried",
  "data-arrived",
  "handed-back-to-app",
  "return-route-traced",
  "cached-for-reuse",
] as const;

type A006State = (typeof stateByStep)[number];

export default function A006Chapter({ step }: ChapterStepProps) {
  const state: A006State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const arrived = state !== "enterprise-queried";
  const handed = state === "handed-back-to-app" || state === "return-route-traced" || state === "cached-for-reuse";
  const traced = state === "return-route-traced" || state === "cached-for-reuse";
  const cached = state === "cached-for-reuse";

  return (
    <div className="az-scene scene-pad">
      <header className="az-head">
        <h1 className="az-title">数据到位与回程</h1>
        <div className="rule az-rule" />
      </header>

      <div className="az-board">
        <svg className="az-wires" viewBox="0 0 1700 800" preserveAspectRatio="none" aria-hidden>
          <path
            className={`az-wire az-wire-out is-on`}
            d="M1100 400 L1160 400 L1160 170 L1350 170 L1350 330"
            pathLength="1"
          />
          <polygon className="az-arrow az-arrow-out is-on" points="1342,318 1358,318 1350,332" />
          <path
            className={`az-wire az-wire-r3${arrived ? " is-on" : ""}`}
            d="M1350 470 L1350 620 L950 620 L950 475"
            pathLength="1"
          />
          <polygon className={`az-arrow az-arrow-r3${arrived ? " is-on" : ""}`} points="942,485 950,471 958,485" />
          <path
            className={`az-wire az-wire-r2${handed ? " is-on" : ""}`}
            d="M950 620 L550 620 L550 475"
            pathLength="1"
          />
          <polygon className={`az-arrow az-arrow-r2${handed ? " is-on" : ""}`} points="542,485 550,471 558,485" />
          <path
            className={`az-wire az-wire-r1${handed ? " is-on" : ""}`}
            d="M400 400 L306 400"
            pathLength="1"
          />
          <polygon className={`az-arrow az-arrow-r1${handed ? " is-on" : ""}`} points="316,392 302,400 316,408" />
          <path
            className={`az-wire az-wire-addr${traced ? " is-on" : ""}`}
            d="M950 158 L950 322"
            pathLength="1"
          />
          <polygon className={`az-arrow az-arrow-addr${traced ? " is-on" : ""}`} points="942,310 950,324 958,310" />
        </svg>

        <div className={`az-ghosts${traced ? " is-on" : ""}`}>
          <span className="az-ghost">国家顶级</span>
          <span className="az-ghost">标识二级</span>
          <span className="az-ghost-note">地址逐段带回</span>
        </div>

        <div className="az-node az-node-app">
          <span>发起应用</span>
        </div>
        <div className="az-node az-node-client">
          <span>解析客户端</span>
        </div>
        <div className="az-node az-node-rec">
          <span>递归系统</span>
        </div>
        <div className="az-node az-node-ent">
          <span>企业解析系统</span>
          <em className={`az-node-sub${arrived ? " is-on" : ""}`}>返回企业应用数据</em>
        </div>

        <span className="az-ticket">⑥ 发出标识查询</span>
        <span className={`az-ticket az-ticket-back${arrived ? " is-on" : ""}`}>⑦ 企业返回数据</span>
        <span className={`az-ticket az-ticket-app${handed ? " is-on" : ""}`}>⑧ 交给发起应用</span>

        <div className={`az-cache${cached ? " is-on" : ""}`}>
          <span className="az-cache-name">请求结果进缓存</span>
          <span className="az-cache-note">下次结果仍可用，可直接使用</span>
        </div>
      </div>
    </div>
  );
}
