import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A015.css";

const states = [
  "layer-division-stated",
  "chain-converged",
  "deployment-boundary-closed",
] as const;
type A015State = (typeof states)[number];

const LAYERS = [
  { key: "感知", note: "现场采集" },
  { key: "身份", note: "标识与安全" },
  { key: "治理", note: "注册与管理" },
  { key: "应用", note: "组织与呈现" },
] as const;

export default function A015Chapter({ step }: ChapterStepProps) {
  const state: A015State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const chainOn = stateIndex >= 1;
  const closedOn = stateIndex >= 2;

  return (
    <div className={`a15-scene scene-pad is-${state}`}>
      <header className="a15-head">
        <p className="a15-kicker">分工规律 · 收束</p>
        <h1 className="a15-title">
          分层协作，<em>不是部署清单</em>
        </h1>
      </header>

      <div className="a15-main">
        <div className="a15-columns" aria-label="每一层只解决一类问题">
          {LAYERS.map((layer) => (
            <article key={layer.key} className="a15-column">
              <span className="a15-column-key">{layer.key}</span>
              <span className="a15-column-note">{layer.note}</span>
              <span className="a15-column-rule" aria-hidden />
              <span className="a15-column-foot">只解决一类问题</span>
            </article>
          ))}
        </div>

        <div className={`a15-chain${chainOn ? " is-on" : ""}`} aria-hidden={!chainOn}>
          <div className="a15-chain-track" aria-hidden>
            {LAYERS.map((layer) => (
              <span key={layer.key} className="a15-chain-node" />
            ))}
          </div>
          <span className="a15-chain-text">跨层协作，形成一条可查询、可管理的职责链</span>
          <span className="a15-chain-chip">三个方向汇于同一身份锚点</span>
        </div>

        <div className={`a15-takeaway${closedOn ? " is-on" : ""}`} aria-hidden={!closedOn}>
          <span className="a15-takeaway-tag">边界</span>
          <p className="a15-takeaway-text">
            这里说的每一层，都是<em>服务架构里的职责关系</em>
          </p>
          <span className="a15-takeaway-vs">≠</span>
          <span className="a15-takeaway-chip">哪家产品的部署清单</span>
        </div>
      </div>
    </div>
  );
}
