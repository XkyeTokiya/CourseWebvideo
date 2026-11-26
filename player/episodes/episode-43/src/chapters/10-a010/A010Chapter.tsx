import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010Chapter.css";

const states = ["common-conditions", "suitability-key", "boundary-of-division"] as const;

const CONDITIONS = ["面向未来一定时期的业务发展需要", "支持弹性扩展"] as const;

const CLARIFY = ["自建，不等于必须自有机房", "委托，不等于责任转移"] as const;

export default function A010Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));

  return (
    <div className={`a10-scene scene-pad a10-phase-${phase}`} data-state={state}>
      <header className="a10-head">
        <p className="a10-kicker">部署模式 · 共同条件</p>
        <h2 className="a10-title">共同条件：分界在责任与资源方式</h2>
      </header>

      <div className="a10-main">
        <ol className="a10-stations">
          <li className={`a10-station${phase >= 0 ? " is-open" : ""}`}>
            <span className="a10-node hero-num" aria-hidden>
              01
            </span>
            <div className="a10-label">
              <p className="a10-zone">条件</p>
              <p className="a10-heading">共同条件</p>
            </div>
            <div className="a10-body">
              <span className="a10-placeholder" aria-hidden />
              <div className="a10-body-inner">
                <div className="a10-shared">
                  <span className="a10-path">自建</span>
                  <span className="a10-path">委托</span>
                  <span className="a10-shared-note">都要满足</span>
                </div>
                <div className="a10-conds">
                  {CONDITIONS.map((item) => (
                    <p key={item} className="a10-cond">
                      <span className="a10-cond-mark" aria-hidden />
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </li>

          <li className={`a10-station${phase >= 1 ? " is-open" : ""}`}>
            <span className="a10-node hero-num" aria-hidden>
              02
            </span>
            <div className="a10-label">
              <p className="a10-zone">关键</p>
              <p className="a10-heading">选择口径</p>
            </div>
            <div className="a10-body">
              <span className="a10-placeholder" aria-hidden />
              <div className="a10-body-inner">
                <div className="a10-key">
                  <p className="a10-key-no">没有对错</p>
                  <span className="a10-key-arrow" aria-hidden>
                    →
                  </span>
                  <p className="a10-key-yes">
                    只看<em>是否适合</em>当前责任与资源条件
                  </p>
                </div>
              </div>
            </div>
          </li>

          <li className={`a10-station${phase >= 2 ? " is-open" : ""}`}>
            <span className="a10-node hero-num" aria-hidden>
              03
            </span>
            <div className="a10-label">
              <p className="a10-zone">落点</p>
              <p className="a10-heading">分界</p>
            </div>
            <div className="a10-body">
              <span className="a10-placeholder" aria-hidden />
              <div className="a10-body-inner">
                <div className="a10-split">
                  <span className="a10-split-chip">责任归属</span>
                  <span className="a10-split-chip">资源依托方式</span>
                  <span className="a10-split-note">分界所在</span>
                </div>
                <p className="a10-split-not">不是设备放在哪里</p>
                <div className="a10-clarify">
                  {CLARIFY.map((item) => (
                    <p key={item} className="a10-clarify-item">
                      <span className="a10-clarify-mark" aria-hidden />
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  );
}
