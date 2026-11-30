import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";

const states = ["custody-flow", "flow-bounded"] as const;
type A007State = (typeof states)[number];

const STATIONS = [
  {
    num: "01",
    tag: "共同起点",
    title: "企业前缀申请",
    sub: "与自建路径相同的起点",
    gate: false,
  },
  {
    num: "02",
    tag: "申请示例",
    title: "提交申请",
    sub: "以向二级节点申请托管为例",
    gate: false,
  },
  {
    num: "03",
    tag: "审核关卡",
    title: "管理员审核",
    sub: "由相应管理员审核",
    gate: true,
  },
] as const;

export default function A007({ step }: ChapterStepProps) {
  const state: A007State = states[step] ?? states[states.length - 1]!;
  const bounded = state === "flow-bounded";

  return (
    <div
      className={`hcs-scene scene-pad${bounded ? " is-bounded" : ""}`}
      data-state={state}
    >
      <header className="hcs-head">
        <p className="hcs-kicker">
          <span className="hcs-kicker-mark" aria-hidden />
          托管怎么走
        </p>
        <h1 className="hcs-title">托管流程：申请、审核、按服务要求使用</h1>
      </header>

      <div className="hcs-main">
        <ol className="hcs-ladder" aria-label="托管流程的申请与审核">
          {STATIONS.map((station) => (
            <li
              key={station.num}
              className={`hcs-station card${station.gate ? " is-gate" : ""}`}
              data-station={station.num}
            >
              <span className="hcs-station-num hero-num">{station.num}</span>
              <div className="hcs-station-body">
                <span className="hcs-station-tag">{station.tag}</span>
                <h2 className="hcs-station-title">{station.title}</h2>
                <p className="hcs-station-sub">{station.sub}</p>
              </div>
              {station.gate && (
                <svg className="hcs-gate" viewBox="0 0 150 120" aria-hidden>
                  <path className="hcs-gate-frame" d="M22 108 V32 H128 V108" />
                  <path className="hcs-gate-frame" d="M12 26 H138" />
                  <path className="hcs-gate-door" d="M48 108 V62 H102 V108" />
                  <path className="hcs-gate-check" d="M64 84 L77 96 L100 66" />
                </svg>
              )}
            </li>
          ))}
        </ol>

        <div className="hcs-output">
          <svg className="hcs-output-flow" viewBox="0 0 90 36" aria-hidden>
            <path className="hcs-output-line" d="M2 18 H74" />
            <path className="hcs-output-line" d="M64 8 L80 18 L64 28" />
          </svg>
          <article className="hcs-result card">
            <div className="hcs-result-head">
              <p className="hcs-result-kicker">流程结果</p>
              <span className="hcs-result-num hero-num">04</span>
            </div>
            <h2 className="hcs-result-title">按服务要求使用标识服务</h2>
            <p className="hcs-result-sub">审核通过之后</p>
            <span className="hcs-result-rule" aria-hidden />
          </article>
        </div>
      </div>

      <section className="hcs-boundary" aria-hidden={!bounded}>
        <span className="hcs-boundary-mark" aria-hidden>
          ×
        </span>
        <p className="hcs-boundary-text">
          承接方、申请条件和审核流程<strong>按实际提供方确认</strong>
        </p>
      </section>
    </div>
  );
}
