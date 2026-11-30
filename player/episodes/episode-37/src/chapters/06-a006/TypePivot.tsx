import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./TypePivot.css";

const stateByStep = ["types-pivoted-to-uicc", "concepts-separated"] as const;

const TYPES = [
  { id: "uicc", name: "UICC", note: "通用集成电路卡", focus: true },
  { id: "module", name: "通信模组", note: "类型之一", focus: false },
  { id: "mcu", name: "微控制单元", note: "类型之一", focus: false },
  { id: "terminal", name: "通信终端", note: "类型之一", focus: false },
] as const;

export default function TypePivot({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`tp-scene scene-pad is-${state}`}>
      <header className="tp-header">
        <p className="tp-kicker">主动载体的类型</p>
        <h1 className="tp-title">先聚焦 UICC，再把两个词拆开</h1>
      </header>

      <div className="tp-main">
        <div className="tp-rail">
          {TYPES.map((item) => (
            <article
              key={item.id}
              className={`tp-type${item.focus ? " is-focus" : ""}`}
            >
              <span className="tp-type-no" aria-hidden="true" />
              <p className="tp-type-name">{item.name}</p>
              <p className="tp-type-note">{item.note}</p>
              {item.focus && (
                <p className="tp-type-full">UICC（通用集成电路卡，Universal Integrated Circuit Card）</p>
              )}
            </article>
          ))}
        </div>

        <div className="tp-lower">
          <aside className="tp-side">
            <p className="tp-side-label">这一页的落点</p>
            <p className="tp-side-title">这次重点认识 UICC</p>
            <p className="tp-side-note">
              它是四类主动载体之一；理解它之前，先分开“卡应用”和“工业标识应用”。
            </p>
            <span className="tp-side-rule" aria-hidden="true" />
          </aside>

          <div className="tp-boundary">
            <article className="tp-concept">
              <header className="tp-concept-head">
                <span className="tp-concept-letter">A</span>
                <p className="tp-concept-name">卡应用</p>
              </header>
              <p className="tp-concept-desc">UICC 内部承载应用的位置</p>
            </article>
            <article className="tp-concept">
              <header className="tp-concept-head">
                <span className="tp-concept-letter">B</span>
                <p className="tp-concept-name">工业标识应用</p>
              </header>
              <p className="tp-concept-desc">封装工业互联网标识接入能力的卡应用</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
