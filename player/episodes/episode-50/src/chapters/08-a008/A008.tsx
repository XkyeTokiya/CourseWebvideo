import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const states = ["shared-origin", "split-responsibilities"] as const;
type A008State = (typeof states)[number];

export default function A008({ step }: ChapterStepProps) {
  const state: A008State = states[step] ?? states[states.length - 1]!;
  const split = state === "split-responsibilities";

  return (
    <div
      className={`shr-scene scene-pad${split ? " is-split" : ""}`}
      data-state={state}
    >
      <header className="shr-head">
        <p className="shr-kicker">
          <span className="shr-kicker-mark" aria-hidden />
          同一起点，两种责任
        </p>
        <h1 className="shr-title">起点相同，第二步责任分叉</h1>
      </header>

      <section className="shr-origin" aria-label="两条路共同的起点">
        <span className="shr-origin-step">第一步</span>
        <h2 className="shr-origin-title">企业前缀申请</h2>
        <p className="shr-origin-note">两条路共同的起点</p>
      </section>

      <div className="shr-fork">
        <svg viewBox="0 0 1700 96" preserveAspectRatio="none" aria-hidden>
          <path className="shr-fork-shared" d="M850 0 V28" pathLength={1} />
          <circle className="shr-fork-node" cx="850" cy="32" r="7" />
          <path
            className="shr-fork-line is-self"
            d="M850 32 C 850 72 500 60 410 96"
            pathLength={1}
          />
          <path
            className="shr-fork-line is-host"
            d="M850 32 C 850 72 1200 60 1290 96"
            pathLength={1}
          />
          <path className="shr-fork-tip is-self" d="M402 86 L410 98 L418 86" />
          <path className="shr-fork-tip is-host" d="M1282 86 L1290 98 L1298 86" />
        </svg>
        <span className="shr-fork-label">责任分叉</span>
      </div>

      <div className="shr-paths">
        <article className="shr-path" data-mode="self">
          <header className="shr-path-head">
            <span className="shr-path-mark" aria-hidden />
            <h2 className="shr-path-title">自建</h2>
            <span className="shr-path-step">第二步</span>
          </header>
          <div className="shr-path-main">
            <div className="shr-slot" aria-hidden={split}>
              <span className="shr-slot-idx hero-num">02</span>
              <span className="shr-slot-label">责任落点</span>
            </div>
            <div className="shr-path-body" aria-hidden={!split}>
              <p className="shr-lead">走进企业内部，自己部署节点</p>
              <div className="shr-duty">
                <span className="shr-duty-label">要面对</span>
                <ul className="shr-duty-list">
                  <li>资源扩展</li>
                  <li>系统配置</li>
                </ul>
              </div>
            </div>
          </div>
        </article>

        <article className="shr-path" data-mode="host">
          <header className="shr-path-head">
            <span className="shr-path-mark" aria-hidden />
            <h2 className="shr-path-title">托管</h2>
            <span className="shr-path-step">第二步</span>
          </header>
          <div className="shr-path-main">
            <div className="shr-slot" aria-hidden={split}>
              <span className="shr-slot-idx hero-num">02</span>
              <span className="shr-slot-label">责任落点</span>
            </div>
            <div className="shr-path-body" aria-hidden={!split}>
              <p className="shr-lead">走进与相应服务提供方的托管关系</p>
              <div className="shr-duty">
                <span className="shr-duty-label">要完成</span>
                <ul className="shr-duty-list">
                  <li>提交申请</li>
                  <li>按要求配合审核</li>
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>

      <section className="shr-takeaway" aria-hidden={!split}>
        <span className="shr-takeaway-mark" aria-hidden />
        <p className="shr-takeaway-text">
          起点相同，从<strong>第二步</strong>起，责任开始分叉
        </p>
        <svg className="shr-takeaway-fork" viewBox="0 0 150 44" aria-hidden>
          <path className="shr-takeaway-line" d="M2 22 H56" />
          <circle className="shr-takeaway-node" cx="56" cy="22" r="4" />
          <path className="shr-takeaway-line" d="M56 22 C 90 22 88 8 128 8" />
          <path className="shr-takeaway-line" d="M56 22 C 90 22 88 36 128 36" />
          <path className="shr-takeaway-tip" d="M119 3 L131 8 L119 13" />
          <path className="shr-takeaway-tip" d="M119 31 L131 36 L119 41" />
        </svg>
      </section>
    </div>
  );
}
