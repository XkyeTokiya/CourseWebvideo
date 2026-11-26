import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";

const STATE_BY_STEP = [
  "parse-started",
  "query-reframed",
  "integration-path-shown",
  "deployment-boundary",
] as const;
type A007State = (typeof STATE_BY_STEP)[number];

const STEPS = [
  {
    idx: "01",
    kicker: "起点",
    title: "先对数据标识发起解析",
    body: "把标识体系里的身份关系，接回到业务数据上。",
    visual: "parse",
  },
  {
    idx: "02",
    kicker: "变化",
    title: "从找值到定位对象",
    body: "查询不再只是找一串值，而是按标识找到那一个数据对象。",
    visual: "shift",
  },
  {
    idx: "03",
    kicker: "路径",
    title: "按授权取得并呈现",
    body: "解析结果提供定位信息，再由相应应用按授权取得和呈现业务数据。",
    visual: "path",
  },
] as const;

function StepVisual({ kind }: { kind: (typeof STEPS)[number]["visual"] }) {
  if (kind === "parse") {
    return (
      <div className="a7-parse-visual">
        <div className="a7-token">
          <span className="a7-token-kicker">数据标识</span>
          <span className="a7-token-line is-wide" />
          <span className="a7-token-line" />
          <span className="a7-token-mark">解析</span>
        </div>
        <span className="a7-vis-arrow" aria-hidden>
          →
        </span>
        <div className="a7-data-panel">
          <span className="a7-data-dot" aria-hidden />
          业务数据
        </div>
      </div>
    );
  }
  if (kind === "shift") {
    return (
      <div className="a7-shift-visual">
        <div className="a7-shift-from">
          <span className="a7-shift-label">找一串值</span>
          <span className="a7-fake-value" aria-hidden>
            ·····
          </span>
          <span className="a7-strike" aria-hidden />
        </div>
        <span className="a7-vis-arrow" aria-hidden>
          →
        </span>
        <div className="a7-shift-to">
          <span className="a7-target" aria-hidden />
          <span className="a7-shift-label">数据对象</span>
        </div>
      </div>
    );
  }
  return (
    <div className="a7-path-visual">
      <span className="a7-path-node">解析结果</span>
      <span className="a7-path-link" aria-hidden>
        →
      </span>
      <span className="a7-path-node is-app">应用 · 按授权</span>
      <span className="a7-path-link" aria-hidden>
        →
      </span>
      <span className="a7-path-node is-data">业务数据</span>
    </div>
  );
}

export default function A007({ step }: ChapterStepProps) {
  const state: A007State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const activeIndex = Math.min(Math.max(step, 0), STEPS.length - 1);
  const final = state === "deployment-boundary";

  return (
    <div className={`a7-scene scene-pad${final ? " is-final" : ""}`}>
      <header className="a7-head">
        <div className="a7-title-block">
          <p className="a7-kicker">
            <span className="a7-kicker-mark" aria-hidden />
            客户侧 · 数据查询
          </p>
          <h1 className="a7-title">查询从哪里开始</h1>
        </div>
        <div className="a7-head-mark">
          <span className="a7-head-dot" aria-hidden />
          <span>先解析 · 再定位</span>
        </div>
      </header>

      <div className="a7-main">
        <section className="a7-track" aria-label="客户查询的三个步骤">
          {STEPS.map((s, i) => {
            const status = final
              ? "is-past"
              : i < activeIndex
                ? "is-past"
                : i === activeIndex
                  ? "is-active"
                  : "is-upcoming";
            return (
              <article key={s.idx} className={`a7-step ${status}`}>
                <span className="a7-step-watermark" aria-hidden>
                  {s.idx}
                </span>
                <div className="a7-step-head">
                  <span className="a7-step-idx hero-num">{s.idx}</span>
                  <span className="a7-step-kicker">{s.kicker}</span>
                </div>
                <h2 className="a7-step-title">{s.title}</h2>
                <p className="a7-step-body">{s.body}</p>
                <div className="a7-visual">
                  <StepVisual kind={s.visual} />
                </div>
              </article>
            );
          })}
        </section>

        <section className={`a7-boundary${final ? " is-final" : " is-pending"}`} aria-label={final ? "部署边界" : "部署边界位，待确认"}>
          {final ? (
            <>
              <span className="a7-boundary-label">部署边界</span>
              <p className="a7-boundary-exact">由哪个组件负责接口适配、数据如何呈现，要看实际部署</p>
              <span className="a7-boundary-note">不补具体组件名或协议</span>
            </>
          ) : (
            <div className="a7-boundary-pending">
              <span className="a7-boundary-label is-pending">部署边界</span>
              <span className="a7-boundary-pending-text">组件与呈现方式 · 待确认</span>
              <span className="a7-boundary-pending-dots" aria-hidden>
                ···
              </span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
