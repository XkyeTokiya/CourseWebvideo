import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007Chapter.css";

const states = ["first-axis-answered", "second-axis-opened"] as const;

export default function A007Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const opened = state === "second-axis-opened";

  return (
    <div className="a7-scene scene-pad" data-state={state}>
      <header className="a7-head">
        <div className="a7-head-text">
          <p className="a7-kicker">第二条决策轴线</p>
          <h2 className="a7-title">部署模式：资源依托与运行支撑</h2>
        </div>
        <div className="a7-axis">
          <span className="a7-axis-no hero-num">02</span>
          <span className="a7-axis-label">第二轴线</span>
        </div>
      </header>

      <div className="a7-main">
        <section className="a7-recap">
          <span className="a7-recap-tag">第一件事 · 已答</span>
          <h3 className="a7-recap-title">谁来牵头</h3>
          <p className="a7-recap-sub">建设模式 · 组织与协调</p>
          <span className="a7-done-stamp">
            <svg className="a7-check" viewBox="0 0 36 36" aria-hidden>
              <path pathLength="100" d="M5 20 L14 29 L31 8" />
            </svg>
            已答
          </span>
        </section>

        <svg className={`a7-link${opened ? " is-on" : ""}`} viewBox="0 0 96 40" aria-hidden>
          <path className="a7-link-line" pathLength="100" d="M2 20 H76" />
          <path className="a7-link-head" pathLength="100" d="M60 6 L86 20 L60 34" />
        </svg>

        <section className={`a7-question${opened ? " is-on" : ""}`}>
          <div className="a7-ghost" aria-hidden={opened}>
            <span className="a7-ghost-tag">第二件事</span>
            <span className="a7-ghost-mark">？</span>
          </div>

          <div className="a7-body" aria-hidden={!opened}>
            <span className="a7-body-tag">第二件事</span>
            <div className="a7-rows">
              <div className="a7-row">
                <span className="a7-row-no">01</span>
                <p className="a7-row-text">资源由谁来出</p>
              </div>
              <div className="a7-row">
                <span className="a7-row-no">02</span>
                <p className="a7-row-text">谁来支撑运行</p>
              </div>
            </div>
          </div>

          <span className={`a7-down${opened ? " is-on" : ""}`} aria-hidden />
        </section>
      </div>

      <div className={`a7-pivot-wrap${opened ? " is-on" : ""}`}>
        <div className="a7-pivot-ghost" aria-hidden={opened}>
          <span>部署模式 · 待定义</span>
        </div>

        <div className={`a7-pivot${opened ? " is-on" : ""}`} aria-hidden={!opened}>
          <span className="a7-pivot-tag">部署模式</span>
          <p className="a7-pivot-lead">依托什么资源把系统部署起来</p>
          <svg className="a7-pivot-arrow" viewBox="0 0 84 24" aria-hidden>
            <path className="a7-pivot-line" pathLength="100" d="M2 12 H62" />
            <path className="a7-pivot-head" pathLength="100" d="M48 2 L76 12 L48 22" />
          </svg>
          <p className="a7-pivot-verdict">谁来提供后续的运行支撑</p>
        </div>
      </div>
    </div>
  );
}
