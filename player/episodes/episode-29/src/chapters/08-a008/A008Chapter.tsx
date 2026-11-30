import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008Chapter.css";

const states = [
  "support-stage",
  "path-stage",
  "classification-stage",
  "position-stage",
] as const;
type A8State = (typeof states)[number];

const stateByStep: A8State[] = [
  "support-stage",
  "path-stage",
  "classification-stage",
  "position-stage",
];

const PATHS = [
  { key: "platform", text: "跟工业互联网平台协同" },
  { key: "extend", text: "在已有应用的基础上拓展" },
  { key: "data", text: "探索信息共享、数据安全这类数据要素应用" },
] as const;

export default function A008Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const idx = stateByStep.indexOf(state);
  const path = idx >= 1;
  const classify = idx >= 2;
  const position = idx >= 3;

  return (
    <div className="a8-scene scene-pad" data-state={state}>
      <header className="a8-head">
        <h1 className="a8-title">应用体系：从支撑到分类</h1>
        <span className="a8-head-rule rule" aria-hidden />
      </header>

      <div className="a8-stage">
        <section className={`a8-zone a8-support${path ? " is-past" : ""}`}>
          <p className="a8-kicker">支撑</p>
          <ul className="a8-support-list">
            <li>基础资源</li>
            <li>数据</li>
            <li>应用能力</li>
          </ul>
        </section>

        <section className={`a8-zone a8-path${path ? " is-on" : ""}${classify ? " is-past" : ""}`}>
          <p className="a8-kicker">推进的路子</p>
          <ol className="a8-path-list">
            {PATHS.map((p, i) => (
              <li className="a8-path-step" key={p.key}>
                <span className="a8-path-idx">{`0${i + 1}`}</span>
                <span className="a8-path-text">{p.text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section
          className={`a8-zone a8-class${classify ? " is-on" : ""}${position ? " is-past" : ""}`}
        >
          <p className="a8-kicker">怎么区分</p>
          <div className={`a8-class-rows${classify ? " is-on" : ""}`}>
            <div className="a8-class-row">
              <span className="a8-class-label">按载体分，有</span>
              <span className="a8-tile">被动标识载体</span>
              <span className="a8-class-join">和</span>
              <span className="a8-tile">主动标识载体</span>
            </div>
            <span className="a8-class-sep">；</span>
            <div className="a8-class-row">
              <span className="a8-class-label">按领域分，有</span>
              <span className="a8-tile">公共标识应用</span>
              <span className="a8-class-join">和</span>
              <span className="a8-tile">垂直行业标识应用</span>
            </div>
          </div>
        </section>

        <section className={`a8-zone a8-position${position ? " is-on" : ""}`}>
          <p className="a8-kicker">关键的位置</p>
          <div className="a8-claims">
            <span className="a8-claim">规模化应用能不能推起来</span>
            <span className="a8-claim">行业级应用能不能做出来</span>
            <span className="a8-claim">可持续的业务模式能不能走通</span>
          </div>
          <p className="a8-position-note">二级节点都在关键的位置上。</p>
        </section>
      </div>
    </div>
  );
}
