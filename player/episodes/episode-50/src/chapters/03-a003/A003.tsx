import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const states = ["conditions-stated", "conditions-converged"] as const;
type A003State = (typeof states)[number];

const CONDITIONS = [
  {
    id: "stock",
    badge: "01",
    name: "自有资源",
    question: "企业是不是已经准备好用于节点的自有资源？",
  },
  {
    id: "handover",
    badge: "02",
    name: "是否交托",
    question: "企业是不是需要把标识解析相关的数据和服务交给具备相应能力的机构托管？",
  },
] as const;

export default function A003({ step }: ChapterStepProps) {
  const state: A003State = states[step] ?? states[states.length - 1]!;
  const converged = state === "conditions-converged";

  return (
    <div
      className={`cdc-scene scene-pad${converged ? " is-converged" : ""}`}
      data-state={state}
    >
      <header className="cdc-head">
        <p className="cdc-kicker">
          <span className="cdc-kicker-mark" aria-hidden />
          两个前置条件
        </p>
        <h1 className="cdc-title">
          有没有储备，
          <br />
          <em>愿不愿意交出去</em>
        </h1>
      </header>

      <div className="cdc-main">
        <section className="cdc-cols" aria-label="两个前置条件">
          {CONDITIONS.map((condition) => (
            <article key={condition.id} className="cdc-col card" data-c={condition.id}>
              <div className="cdc-col-head">
                <span className="cdc-badge hero-num">{condition.badge}</span>
              </div>
              <h2 className="cdc-col-name">{condition.name}</h2>
              <p className="cdc-question">{condition.question}</p>
              <span className="cdc-probe" aria-hidden />
              <span className="cdc-node" aria-hidden>
                ?
              </span>
            </article>
          ))}
        </section>

        <div className="cdc-bridge" aria-hidden>
          <svg viewBox="0 0 1700 54" preserveAspectRatio="none">
            <path
              className="cdc-flow is-left"
              d="M413 0 C 413 34 620 54 850 54"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
            />
            <path
              className="cdc-flow is-right"
              d="M1287 0 C 1287 34 1080 54 850 54"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
            />
            <circle className="cdc-flow-node" cx="850" cy="54" r="6" />
          </svg>
        </div>

        <section className="cdc-thesis card" aria-hidden={!converged}>
          <span className="cdc-thesis-mark" aria-hidden />
          <div className="cdc-thesis-body">
            <p className="cdc-thesis-kicker">两个条件合起来看</p>
            <p className="cdc-thesis-text">
              一个看自己有没有储备，一个看自己愿不愿意放出去，
              <br />
              <em>两者合起来，才决定走哪条路。</em>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
