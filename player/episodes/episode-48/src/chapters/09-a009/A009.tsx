import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A009.css";

const STATE_BY_STEP = ["monitoring-summarized", "periodicity-limited"] as const;

export default function A009({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "monitoring-summarized";

  return (
    <div className="mn-scene scene-pad" data-state={state}>
      <header className="mn-head">
        <p className="mn-kicker">六类同步 · 第五、六类</p>
        <h1>监测报状态，业务按周期</h1>
      </header>

      <div className="mn-body">
        <figure className="mn-media">
          <div className="mn-media-frame card">
            <img src={m003} alt="匿名数据监测与运行值班现场占位图，正式素材待提供" />
          </div>
          <figcaption className="mn-media-note">M003 · 现场占位图（原图待提供）</figcaption>
        </figure>

        <div className="mn-rail">
          <section className="mn-block mn-block--mon card" aria-label="运行监测数据同步">
            <header className="mn-block-head">
              <span className="mn-block-name">运行监测数据</span>
              <span className="mn-block-tag">状态与异常</span>
            </header>

            <div className="mn-targets">
              <span className="mn-target-label">报给</span>
              <span className="mn-node">二级节点</span>
              <span className="mn-target-plus" aria-hidden>
                +
              </span>
              <span className="mn-node">国家顶级节点</span>
            </div>

            <div className="mn-classes">
              <article className="mn-class">
                <header className="mn-class-head">
                  <span className="mn-class-name">统计类</span>
                  <span className="mn-class-tag">举例</span>
                </header>
                <p className="mn-class-body">注册响应时延 · 解析响应时延</p>
              </article>

              <article className="mn-class">
                <header className="mn-class-head">
                  <span className="mn-class-name">异常报告类</span>
                  <span className="mn-class-tag is-warm">及时</span>
                </header>
                <p className="mn-class-body">说明系统出了什么异常</p>
                <p className="mn-class-note">发现问题尽快上报</p>
              </article>
            </div>
          </section>

          <section className="mn-block mn-block--biz card" aria-label="业务数据同步">
            <span className="mn-ghost" aria-hidden>
              业务数据同步
            </span>
            <div className="mn-biz">
              <header className="mn-block-head">
                <span className="mn-block-name">业务数据</span>
                <span className="mn-block-tag is-mute">标识应用</span>
              </header>

              <div className="mn-flow">
                <span className="mn-node">周期性</span>
                <i className="mn-arrow" aria-hidden />
                <span className="mn-node">二级节点</span>
              </div>

              <p className="mn-biz-note">内容主要与标识应用相关</p>
            </div>
          </section>
        </div>
      </div>

      <footer className="mn-limit">
        <span className="mn-limit-ghost" aria-hidden>
          限定
        </span>
        <div className="mn-limit-cols">
          <div className="mn-limit-col">
            <span className="mn-limit-label">周期性</span>
            <p className="mn-limit-main">按字面理解</p>
            <p className="mn-limit-sub">不换算成日 / 小时 / 实时流</p>
          </div>
          <span className="mn-limit-div" aria-hidden />
          <div className="mn-limit-col mn-limit-col--warm">
            <span className="mn-limit-label">时延</span>
            <p className="mn-limit-main">只是举例</p>
            <p className="mn-limit-sub">不设阈值 / 告警等级 / 性能指标</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
