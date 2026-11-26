import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002Chapter.css";

const stateByStep = ["layers-visible", "scope-narrowed"] as const;

export default function A002Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const scoped = state === "scope-narrowed";

  return (
    <div
      className={`a2-scene scene-pad${scoped ? " is-scope" : ""}`}
      data-state={state}
    >
      <header className="a2-head">
        <h1 className="a2-title">体系为什么分工</h1>
        <span className="a2-head-rule rule" aria-hidden />
      </header>

      <div className="a2-main">
        <div className="a2-diagram">
          <div className="a2-outcomes">
            <span className="a2-outcome">注册</span>
            <span className="a2-outcome">查询</span>
          </div>

          <div className="a2-stack">
            <div className="a2-band a2-band-first">
              <span className="a2-band-name">国家顶级节点</span>
            </div>
            <div className="a2-band a2-band-middle">
              <span className="a2-band-caption">不同层级的节点协作运行</span>
            </div>
            <div className="a2-band a2-band-last">
              <span className="a2-band-name">企业节点</span>
            </div>
            <span className="a2-thread a2-thread-one" aria-hidden />
            <span className="a2-thread a2-thread-two" aria-hidden />
          </div>

          <div className="a2-object">
            <span className="a2-object-label">工业对象</span>
            <span className="a2-object-items">设备 · 零部件</span>
          </div>
        </div>

        <aside className="a2-scope card">
          <p className="a2-scope-label">本集范围</p>
          <p className="a2-scope-hero">只看两端</p>
          <p className="a2-scope-note">不同节点承担不同层次的责任</p>
        </aside>
      </div>
    </div>
  );
}
