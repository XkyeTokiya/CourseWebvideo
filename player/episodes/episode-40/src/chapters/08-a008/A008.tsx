import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const states = ["top-band-placed", "addressing-explained", "system-relation-closed"] as const;
type A008State = (typeof states)[number];

export default function A008Chapter({ step }: ChapterStepProps) {
  const state: A008State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const noteOn = stateIndex >= 1;
  const closedOn = stateIndex >= 2;

  return (
    <div className={`a8-scene scene-pad is-${state}`}>
      <header className="a8-head">
        <p className="a8-kicker">体系最上层 · 寻址</p>
        <h1 className="a8-title">
          顶层节点的<em>位置</em>
        </h1>
      </header>

      <div className="a8-main">
        <section className="a8-strata" aria-label="体系上层与下层服务">
          <div className="a8-band is-top">
            <span className="a8-band-tag">最上层</span>
            <span className="a8-band-name">国家顶级节点</span>
            <span className="a8-band-duty">为标识提供寻址位置</span>
          </div>
          <span className="a8-bracket" aria-hidden>
            <i />
            体系上下关系
          </span>
          <div className="a8-lower">
            <span className="a8-band is-lower">下层服务</span>
            <span className="a8-band is-lower" aria-hidden />
            <span className="a8-band is-lower" aria-hidden />
          </div>
        </section>

        <aside className={`a8-note${noteOn ? " is-on" : ""}`} aria-label="寻址含义">
          {noteOn ? (
            <>
              <span className="a8-note-kicker">寻址</span>
              <p className="a8-note-text">
                给标识安排一个<em>可定位、可查询</em>的位置
              </p>
              <p className="a8-note-foot">听起来专业，其实说的是这件事</p>
            </>
          ) : (
            <div className="a8-note-ghost">
              <span>寻址含义</span>
              <span>待展开</span>
            </div>
          )}
        </aside>
      </div>

      <div className={`a8-boundary${closedOn ? " is-on" : ""}`} aria-hidden={!closedOn}>
        <span className="a8-boundary-tag">范围</span>
        <p className="a8-boundary-text">
          节点处在最上层，和下面的服务保持<em>体系上的关系</em>
        </p>
        <span className="a8-boundary-vs">≠</span>
        <span className="a8-boundary-chip">现实部署拓扑</span>
      </div>
    </div>
  );
}
