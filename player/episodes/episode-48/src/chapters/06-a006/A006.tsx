import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";

const STATE_BY_STEP = ["anchor-need", "six-classes-routed"] as const;

const CLASSES = [
  { idx: "01", name: "注册数据" },
  { idx: "02", name: "统计数据" },
  { idx: "03", name: "元数据" },
  { idx: "04", name: "主数据" },
  { idx: "05", name: "运行监测数据" },
  { idx: "06", name: "业务数据" },
] as const;

function LoopGlyph() {
  return (
    <svg className="xn-loop-icon" viewBox="0 0 64 64" aria-hidden>
      <path d="M52 24a22 22 0 1 0 4 16" />
      <path d="M52 24V10M52 24H38" />
    </svg>
  );
}

export default function A006({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "anchor-need";

  return (
    <div className="xn-scene scene-pad" data-state={state}>
      <header className="xn-head">
        <p className="xn-kicker">六类同步 · 总则</p>
        <h1>六类数据为什么要往外同步</h1>
      </header>

      <section className="xn-anchor" aria-label="共同前提">
        <span className="xn-anchor-label">共同前提</span>
        <p className="xn-anchor-text">数据同步，是保证标识体系可用的必要工作</p>
        <span className="xn-anchor-badge">
          <i aria-hidden />
          体系可用
        </span>
      </section>

      <div className="xn-mid">
        <div className="xn-diagram" aria-hidden>
          <span className="xn-diagram-kicker">体系连接</span>
          <div className="xn-flow">
            <div className="xn-side">
              <div className="xn-node">
                <b>企业节点</b>
                <span>数据只在本地</span>
              </div>
              <span className="xn-loop">
                <LoopGlyph />
                本地转圈
              </span>
            </div>
            <div className="xn-broken">
              <i className="xn-seg" />
              <span className="xn-break-mark">断</span>
              <i className="xn-seg" />
            </div>
            <div className="xn-node is-remote">
              <b>上级节点</b>
              <span>体系需要连通</span>
            </div>
          </div>
          <p className="xn-diagram-caption">一个节点的数据只在本地转圈，整个体系就是断的</p>
        </div>

        <div className="xn-classes">
          {CLASSES.map((item, index) => (
            <article
              key={item.idx}
              className="xn-class"
              style={{ "--xn-i": String(index) } as CSSProperties}
            >
              <span className="xn-class-idx">{item.idx}</span>
              <span className="xn-class-name">{item.name}</span>
              <span className="xn-class-arrow">→ 上级节点</span>
            </article>
          ))}
        </div>
      </div>

      <footer className="xn-boundary">
        <span className="xn-boundary-ghost" aria-hidden>
          边界
        </span>
        <div className="xn-boundary-content">
          <span className="xn-boundary-label">边界</span>
          <ul className="xn-boundary-items">
            <li>方向节奏不完全一样</li>
            <li>遵循相应对接协议和技术要求</li>
            <li>只讲责任关系，不等于已核验接口实现</li>
          </ul>
          <span className="xn-next">
            沿商品逐类过一遍
            <i aria-hidden>→</i>
          </span>
        </div>
      </footer>
    </div>
  );
}
