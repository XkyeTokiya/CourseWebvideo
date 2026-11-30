import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ForkPaths.css";

const states = [
  "two-routes-opened",
  "pivot-on-data-ownership",
  "no-superiority-claim",
] as const;
type ForkState = (typeof states)[number];

export default function ForkPaths({ step }: ChapterStepProps) {
  const state: ForkState = states[step] ?? states[states.length - 1]!;
  const pivoted = state !== "two-routes-opened";
  const bounded = state === "no-superiority-claim";

  return (
    <div
      className={`fk-scene scene-pad${pivoted ? " is-pivoted" : ""}${
        bounded ? " is-bounded" : ""
      }`}
    >
      <header className="fk-head">
        <h1 className="fk-title">拿到前缀之后的两条路径</h1>
        <p className="fk-lead">企业拿到前缀以后，有两条注册途径</p>
      </header>

      <div className="fk-flow">
        <div className="fk-start">
          <span className="fk-start-label">共同起点</span>
          <span className="fk-start-text">企业先申请并获得前缀</span>
        </div>

        <svg
          className="fk-fork"
          viewBox="0 0 1240 58"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M620 0 L280 58" />
          <path d="M620 0 L960 58" />
        </svg>

        <div className="fk-routes">
          <article className="fk-route card">
            <span className="fk-route-kicker">路径一</span>
            <h2 className="fk-route-title">托管</h2>
            <p className="fk-route-desc">选择二级节点的托管能力</p>
            <div className="fk-route-chain" aria-hidden="true">
              <span>企业</span>
              <i>→</i>
              <span>二级节点托管</span>
            </div>
          </article>
          <article className="fk-route card">
            <span className="fk-route-kicker">路径二</span>
            <h2 className="fk-route-title">自建</h2>
            <p className="fk-route-desc">自己建设企业节点</p>
            <div className="fk-route-chain" aria-hidden="true">
              <span>企业</span>
              <i>→</i>
              <span>企业节点</span>
            </div>
          </article>
        </div>

        <div className="fk-pivot">
          <span className="fk-pivot-label">差别</span>
          <p className="fk-pivot-text">企业标识数据由谁来管理</p>
        </div>

        <div className="fk-boundary">
          <p className="fk-boundary-lead">不是产品之间的高下之分</p>
          <p className="fk-boundary-main">
            不是托管更简单、自建更高级；而是数据管理责任落在哪里的差别
          </p>
        </div>
      </div>
    </div>
  );
}
