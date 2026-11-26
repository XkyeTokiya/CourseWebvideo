import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008CapacityBoundary.css";

const states = ["two-not-equals", "entry-positioned", "boundary-held"] as const;

const RECORDS = ["工艺参数", "质量记录", "维护历史"] as const;

const STRIPES = [6, 12, 5, 9, 4, 14, 6, 10, 5, 8, 12, 4, 9, 6, 13, 5, 10, 7] as const;

export default function A008CapacityBoundary({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const bandOn = phase >= 1;
  const boundaryOn = phase >= 2;

  return (
    <div className="a8-scene scene-pad">
      <header className="a8-head">
        <p className="a8-kicker">用法边界 · 两个不等于</p>
        <h1 className="a8-title">
          容量高，<em>不等于</em>数据仓库
        </h1>
      </header>

      <div className="a8-main">
        <article className="a8-col card">
          <div className="a8-col-head">
            <span className="a8-col-index hero-num">01</span>
            <span className="a8-col-tag">现场可读性</span>
          </div>
          <p className="a8-claim">
            <span className="a8-claim-a">容量更高</span>
            <span className="a8-claim-b">
              <em>不等于</em>在任何现场都更容易读
            </span>
          </p>
          <div className="a8-demo">
            <div className="a8-panel">
              <span className="a8-panel-label">容量</span>
              <div className="a8-bar" aria-hidden>
                <span className="a8-bar-fill" />
              </div>
              <span className="a8-panel-note">可以更高</span>
            </div>
            <span className="a8-demo-neq" aria-hidden>
              ≠
            </span>
            <div className="a8-panel">
              <span className="a8-panel-label">现场易读</span>
              <div className="a8-bar a8-bar--open" aria-hidden>
                <span className="a8-bar-q">?</span>
              </div>
              <span className="a8-panel-note">未必更高</span>
            </div>
          </div>
        </article>

        <article className="a8-col a8-col--write card">
          <div className="a8-col-head">
            <span className="a8-col-index hero-num">02</span>
            <span className="a8-col-tag">业务数据</span>
          </div>
          <p className="a8-claim">
            <span className="a8-claim-a">容量更高</span>
            <span className="a8-claim-b">
              <em>也不等于</em>把业务数据全写进码面
            </span>
          </p>
          <div className="a8-demo">
            <div className="a8-panel">
              <span className="a8-panel-label">业务数据</span>
              <div className="a8-records">
                {RECORDS.map((record, i) => (
                  <span
                    key={record}
                    className="a8-record"
                    style={{ "--a8-i": String(i) } as CSSProperties}
                  >
                    {record}
                  </span>
                ))}
              </div>
              <span className="a8-panel-note">全都写进</span>
            </div>
            <span className="a8-demo-neq" aria-hidden>
              ≠
            </span>
            <div className="a8-panel">
              <span className="a8-panel-label">码面</span>
              <div className="a8-surface" aria-hidden>
                <span className="a8-stripes">
                  {STRIPES.map((width, i) => (
                    <span
                      key={`${width}-${i}`}
                      className="a8-stripe"
                      style={
                        { "--a8-w": `${width}px`, "--a8-i": String(i) } as CSSProperties
                      }
                    />
                  ))}
                </span>
              </div>
              <span className="a8-panel-note a8-panel-note--warn">不是数据仓库</span>
            </div>
          </div>
        </article>
      </div>

      <section className={`a8-band${bandOn ? " is-on" : ""}`}>
        <span className="a8-band-tag">判断</span>
        <div className="a8-band-inner">
          <div className="a8-band-position">
            <p className="a8-band-kicker">入口定位</p>
            <p className="a8-band-line">
              被动标识载体：承载<strong>标识编码</strong>，作为对象的一个
              <span className="a8-band-em">稳定入口</span>
            </p>
            <div className="a8-flow">
              <span className="a8-flow-node">码面</span>
              <span className="a8-flow-link" aria-hidden />
              <span className="a8-flow-node">识读之后解析</span>
              <span className="a8-flow-link" aria-hidden />
              <span className="a8-flow-node a8-flow-node--later">后续环节取得具体信息</span>
            </div>
          </div>
          <div className={`a8-boundary${boundaryOn ? " is-held" : ""}`}>
            <p className="a8-band-kicker a8-band-kicker--boundary">系统边界</p>
            <div className="a8-boundary-body">
              <div className="a8-boundary-pair">
                <span className="a8-boundary-side">入口</span>
                <span className="a8-boundary-cut" aria-hidden />
                <span className="a8-boundary-side a8-boundary-side--data">不断变化的业务数据</span>
              </div>
              <p className="a8-boundary-note">分开，通常更便于维护</p>
              <span className="a8-stamp">码面不替代业务系统</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
