import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007Chapter.css";

const states = [
  "two-systems-question",
  "dual-systems-parallel",
  "data-flow-clear",
  "layer-boundary",
] as const;
type A7State = (typeof states)[number];

const stateByStep: A7State[] = [
  "two-systems-question",
  "dual-systems-parallel",
  "data-flow-clear",
  "layer-boundary",
];

const FLOW = [
  { key: "reg", label: "标识注册子系统", note: "接收业务数据" },
  { key: "center", label: "标识数据中心", note: "完成处理" },
  { key: "sync", label: "数据同步子系统", note: "下发数据" },
  { key: "resolve", label: "标识解析子系统", note: "对外响应" },
] as const;

export default function A007Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const cards = state !== "two-systems-question";
  const flow = state === "data-flow-clear" || state === "layer-boundary";
  const bounded = state === "layer-boundary";

  return (
    <div className="a7-scene scene-pad" data-state={state}>
      <header className="a7-head">
        <h1 className="a7-title">两套系统与数据流转</h1>
        <span className="a7-head-rule rule" aria-hidden />
      </header>

      <div className="a7-stage">
        <p className="a7-lead">
          这些功能由谁来执行？<span className="a7-lead-mark">功能架构里有两个部分。</span>
        </p>

        <div className={`a7-cards${cards ? " is-on" : ""}${flow ? " is-dim" : ""}`}>
          <article className="a7-card" data-card="snms">
            <span className="a7-card-idx">01</span>
            <p className="a7-card-line">
              <span className="a7-card-name">二级节点业务管理系统</span>{" "}
              <span className="a7-acronym">SNMS</span>
              <span className="a7-card-sep">：</span>
              <span className="a7-card-role">面向用户交互和业务管理</span>
            </p>
          </article>

          <article className="a7-card" data-card="idis">
            <span className="a7-card-idx">02</span>
            <p className="a7-card-line">
              <span className="a7-card-name">二级节点智能分布式标识系统</span>{" "}
              <span className="a7-acronym">IDIS</span>
              <span className="a7-card-sep">：</span>
              <span className="a7-card-role">
                以接口形式为 SNMS 和上层应用提供标识注册、数据同步、解析、代理这些核心支撑
              </span>
            </p>
          </article>
        </div>

        <div className={`a7-flow${flow ? " is-on" : ""}`} aria-hidden={!flow}>
          <ol className="a7-flow-track">
            {FLOW.map((s, i) => (
              <li className="a7-flow-step" key={s.key} data-step={i}>
                <span className="a7-flow-label">{s.label}</span>
                <span className="a7-flow-note">{s.note}</span>
              </li>
            ))}
            <li className="a7-flow-step" data-step="4" data-terminal="true">
              <span className="a7-flow-label">终端查询</span>
              <span className="a7-flow-note">对外响应</span>
            </li>
          </ol>
          <p className="a7-flow-exact">
            业务数据由标识注册子系统接收，在标识数据中心完成处理，再经数据同步子系统交给标识解析子系统，由它对外响应终端的查询
          </p>
        </div>

        <div className={`a7-takeaway${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
          <p className="a7-takeaway-kicker">层次边界</p>
          <p className="a7-takeaway-text">
            把平台提供什么能力、能力怎么分层看清楚就够了；能力内部的运转细节，是更靠内的一层。
          </p>
        </div>
      </div>
    </div>
  );
}
