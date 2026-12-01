import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";
import m003 from "./assets/m003.png";

const states = ["status-observed", "reports-flowing", "feedback-loop-formed"] as const;

const REPORTS = ["解析运行日志", "运行状态", "安全状态", "异常情况"] as const;

export default function A007Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stateIndex = states.indexOf(state);
  const reportOn = stateIndex >= 1;
  const feedbackOn = stateIndex >= 2;

  return (
    <div className={`a7-scene scene-pad${reportOn ? " is-report" : ""}${feedbackOn ? " is-feedback" : ""}`}>
      <header className="a7-head">
        <p className="a7-kicker">监测 · 节点健不健康</p>
        <h1 className="a7-title">运行监测：观察状态并反馈</h1>
      </header>

      <div className="a7-body">
        <figure className="a7-media">
          <div className="a7-screen">
            <img src={m003} alt="机房一侧机柜灯闪，值班人员坐在操作台前看屏幕" />
            <span className="a7-scan" aria-hidden />
            <span className="a7-screen-tag">实时观察</span>
          </div>

          <div className="a7-trace">
            <div className="a7-trace-head">
              <span className="a7-trace-label">运行状态</span>
              <span className="a7-trace-note">持续观察</span>
            </div>
            <svg
              className="a7-trace-wave"
              viewBox="0 0 600 90"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                pathLength="1"
                d="M0 58 H70 L86 58 L98 26 L114 82 L128 42 L142 58 H214 L230 58 L244 24 L260 78 L274 46 L288 58 H366 L384 58 L398 22 L414 80 L428 44 L442 58 H520 L536 58 L548 34 L562 76 L576 48 H600"
              />
            </svg>
          </div>

          <figcaption className="a7-cap">
            <span>M003 · 机房监控位</span>
            <span>机柜列与运行屏</span>
          </figcaption>
        </figure>

        <div className="a7-rail">
          <div className="a7-steps">
            <span className="a7-spine" aria-hidden />

            <section className="a7-seg a7-seg1">
              <span className="a7-node hero-num">01</span>
              <div className="a7-seg-body">
                <div className="a7-seg-head">
                  <span className="a7-seg-tag">观察</span>
                  <h2 className="a7-seg-title">运行状态</h2>
                </div>
                <p className="a7-question">现在运转正常不正常？</p>
                <p className="a7-seg-text">实时观察企业节点的运行状态</p>
              </div>
            </section>

            <section className={`a7-seg a7-seg2${reportOn ? " is-on" : ""}`}>
              <span className="a7-node hero-num">02</span>
              <div className="a7-seg-body">
                <div className="a7-seg-head">
                  <span className="a7-seg-tag is-report">上报</span>
                  <h2 className="a7-seg-title">接受监测</h2>
                </div>

                <div className="a7-monitors">
                  <div className="a7-monitor-col">
                    <span className="a7-monitor">国家顶级节点</span>
                    <span className="a7-up" aria-hidden />
                  </div>
                  <div className="a7-monitor-col">
                    <span className="a7-monitor">二级节点</span>
                    <span className="a7-up" aria-hidden />
                  </div>
                </div>

                <div className="a7-reports">
                  {REPORTS.map((report, i) => (
                    <span
                      key={report}
                      className="a7-report"
                      style={{ "--a7-i": String(i) } as CSSProperties}
                    >
                      {report}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section className={`a7-seg a7-seg3${feedbackOn ? " is-on" : ""}`}>
              <span className="a7-node hero-num">03</span>
              <div className="a7-seg-body">
                <div className="a7-seg-head">
                  <span className="a7-seg-tag is-feedback">反馈</span>
                  <h2 className="a7-seg-title">维护优化</h2>
                </div>
                <p className="a7-seg-text">依据运行态势分析，及时维护和优化</p>
              </div>
            </section>
          </div>

          <div className={`a7-final${feedbackOn ? " is-on" : ""}`}>
            <svg className="a7-loop" viewBox="0 0 48 48" aria-hidden>
              <path d="M38 24a14 14 0 1 1-5-10.7" />
              <path d="M38 8v9h-9" />
            </svg>
            <div className="a7-final-body">
              <span className="a7-final-kicker">持续的观察和反馈</span>
              <div className="a7-final-words">
                <span>高效</span>
                <span>稳定</span>
                <span>安全</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
