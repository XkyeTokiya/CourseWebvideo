import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009Chapter.css";

const states = [
  "entrustment-split",
  "responsibility-retained",
  "responsibility-retained",
] as const;

export default function A009Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const retained = step >= 1;
  const reaffirmed = step >= 2;

  return (
    <div className="a9-scene scene-pad" data-state={state}>
      <header className="a9-head">
        <p className="a9-kicker">部署模式 · 委托</p>
        <h2 className="a9-title">委托部署：分工改变，责任不转移</h2>
      </header>

      <div className="a9-main">
        <section className="a9-principal">
          <span className="a9-tag">委托方</span>
          <h3 className="a9-principal-title">责任主体</h3>
          <p className="a9-principal-sub">把部署交给运行机构</p>
        </section>

        <div className="a9-relay">
          <span className="a9-relay-label">委托</span>
          <svg className="a9-relay-arrow" viewBox="0 0 150 28" aria-hidden>
            <path className="a9-relay-line" pathLength="100" d="M2 14 H118" />
            <path className="a9-relay-head" pathLength="100" d="M104 4 L144 14 L104 24" />
          </svg>
        </div>

        <section className="a9-runner">
          <span className="a9-tag a9-tag-green">受托方</span>
          <h3 className="a9-runner-title">国家顶级节点运行机构</h3>

          <div className="a9-duties">
            <div className="a9-duty">
              <span className="a9-duty-label">部署</span>
              <p className="a9-duty-text">承担部署实施</p>
            </div>
            <div className="a9-duty">
              <span className="a9-duty-label">运行支撑</span>
              <p className="a9-duty-text">提供后续运行支撑</p>
            </div>
          </div>

          <p className="a9-runner-foot">部署与运行支撑，由专业机构承担</p>
        </section>
      </div>

      <div className={`a9-thesis${retained ? " is-on" : ""}${reaffirmed ? " is-reaffirmed" : ""}`}>
        <span className="a9-thesis-ghost" aria-hidden={retained}>
          责任归属
        </span>

        <div className="a9-thesis-body" aria-hidden={!retained}>
          <span className="a9-thesis-back" aria-hidden>
            ←
          </span>
          <p className="a9-thesis-lead">
            二级节点仍然属于<em>责任主体</em>
          </p>
          <p className="a9-thesis-verdict">委托改变分工，不改变责任</p>
        </div>
      </div>
    </div>
  );
}
