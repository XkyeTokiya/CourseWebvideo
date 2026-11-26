import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";

const STATE_BY_STEP = ["registration-track", "statistics-bounded"] as const;

const STAT_OBJECTS = ["标识注册量", "标识解析量", "统计分析结果"] as const;

function LoopIcon() {
  return (
    <svg className="rc-icon" viewBox="0 0 56 56" aria-hidden>
      <path d="M44 24a18 18 0 1 0 3 12" />
      <path d="M44 24v-10M44 24h-10" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg className="rc-icon" viewBox="0 0 56 56" aria-hidden>
      <path d="M31 6L13 32h12l-2 18 20-28H31z" />
    </svg>
  );
}

export default function A007({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "registration-track";

  return (
    <div className="rc-scene scene-pad" data-state={state}>
      <header className="rc-head">
        <p className="rc-kicker">六类同步 · 前两类</p>
        <h1>注册与统计：身份和数量的上行</h1>
      </header>

      <div className="rc-body">
        <section className="rc-track rc-track--reg card" aria-label="注册数据同步">
          <div className="rc-track-head">
            <span className="rc-track-name">注册数据同步</span>
            <span className="rc-track-tag">身份与变更</span>
          </div>

          <div className="rc-lanes">
            <article className="rc-lane">
              <span className="rc-lane-icon">
                <LoopIcon />
              </span>
              <div className="rc-lane-body">
                <p className="rc-lane-title">定期同步</p>
                <p className="rc-lane-sub">平时定期同步</p>
              </div>
            </article>
            <article className="rc-lane">
              <span className="rc-lane-icon">
                <BoltIcon />
              </span>
              <div className="rc-lane-body">
                <p className="rc-lane-title">变更时实时申请</p>
                <p className="rc-lane-sub">提交后经二级节点审核</p>
              </div>
            </article>
          </div>

          <div className="rc-route">
            <span className="rc-route-label">变更路径</span>
            <div className="rc-route-track">
              <span className="rc-node">企业节点</span>
              <i className="rc-arrow" aria-hidden />
              <span className="rc-node">二级节点 · 审核</span>
              <i className="rc-arrow" aria-hidden />
              <span className="rc-node">国家顶级节点</span>
            </div>
          </div>
        </section>

        <section className="rc-track rc-track--stat card" aria-label="统计数据同步">
          <span className="rc-ghost" aria-hidden>
            统计数据同步
          </span>
          <div className="rc-stat">
            <div className="rc-track-head">
              <span className="rc-track-name">统计数据同步</span>
              <span className="rc-track-tag is-warm">数量与分析</span>
            </div>
            <p className="rc-stat-intro">按要求向二级节点上报</p>
            <ul className="rc-objects">
              {STAT_OBJECTS.map((item) => (
                <li key={item}>
                  <i aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="rc-report">
              <span className="rc-report-label">上报</span>
              <i className="rc-report-arrow" aria-hidden />
              <span className="rc-report-target">二级节点</span>
            </div>
          </div>
        </section>
      </div>

      <footer className="rc-boundary">
        <span className="rc-boundary-ghost" aria-hidden>
          统计边界
        </span>
        <div className="rc-boundary-content">
          <span className="rc-boundary-label">边界</span>
          <p className="rc-boundary-eq">
            <b>注册量 · 解析量</b> 是统计对象
          </p>
          <span className="rc-neq" aria-hidden>
            ≠
          </span>
          <p className="rc-boundary-neq">当前平台口径 / 质量达标线</p>
          <p className="rc-boundary-sub">反映体系里发生了什么</p>
        </div>
      </footer>
    </div>
  );
}
