import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010.css";

const states = ["control-branch-set", "anchor-converged", "storage-boundary-closed"] as const;
type A010State = (typeof states)[number];

const LANES = [
  { key: "data", label: "数据", note: "上行" },
  { key: "query", label: "查询", note: "按标识" },
  { key: "control", label: "控制", note: "反向" },
] as const;

export default function A010Chapter({ step }: ChapterStepProps) {
  const state: A010State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const converged = stateIndex >= 1;
  const boundaryOn = stateIndex >= 2;

  return (
    <div className={`a10-scene scene-pad is-${state}`}>
      <header className="a10-head">
        <p className="a10-kicker">协作方向 · 身份锚点</p>
        <h1 className="a10-title">
          三个方向，<em>一个身份锚点</em>
        </h1>
      </header>

      <div className="a10-main">
        <div className="a10-lanes" aria-label="数据、查询、控制三个方向收束到同一身份锚点">
          {LANES.map((lane, i) => {
            const laneOn = lane.key === "control" || converged;
            return (
              <div
                key={lane.key}
                className={`a10-lane is-${lane.key}${laneOn ? " is-on" : ""}`}
                style={{ "--a10-i": String(i) } as CSSProperties}
              >
                <span className="a10-lane-label">
                  <b>{lane.label}</b>
                  <small>{lane.note}</small>
                </span>
                <span className="a10-lane-line" aria-hidden>
                  <i />
                </span>
                <span className="a10-lane-tip" aria-hidden>
                  →
                </span>
              </div>
            );
          })}
          <span className={`a10-collector${converged ? " is-on" : ""}`} aria-hidden />
          <div className={`a10-anchor${converged ? " is-on" : ""}`}>
            {converged ? (
              <>
                <span className="a10-anchor-ring" aria-hidden />
                <span className="a10-anchor-kicker">共同点</span>
                <span className="a10-anchor-name">同一个身份锚点</span>
                <span className="a10-anchor-note">靠同一个标识身份对号入座</span>
              </>
            ) : (
              <span className="a10-anchor-ghost">身份锚点 · 待汇聚</span>
            )}
          </div>
        </div>
      </div>

      <div className={`a10-boundary${boundaryOn ? " is-on" : ""}`} aria-hidden={!boundaryOn}>
        <span className="a10-boundary-tag">边界</span>
        <p className="a10-boundary-text">
          身份锚点<em>不等于</em>数据存放位置
        </p>
        <span className="a10-boundary-chip">数据不一定都存放在载体里</span>
      </div>
    </div>
  );
}
