import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006ChecklistGate.css";

const CARDS = [
  { id: "01", items: ["申请主体保持一致"] },
  { id: "02", items: ["三类信息完整", "材料可以核验"] },
  { id: "03", items: ["自编码前缀与主体的关系一致"] },
] as const;

export default function A006ChecklistGate({ step }: ChapterStepProps) {
  const checked = step >= 1;

  return (
    <div className={`ck-scene scene-pad${checked ? " is-checked" : ""}`}>
      <header className="ck-head">
        <div className="ck-head-main">
          <p className="ck-kicker">核对完成 · 才正式提交</p>
          <h1 className="ck-title">
            提交前的<em>四项</em>核对
          </h1>
        </div>
        <p className="ck-head-note">逐项核对</p>
      </header>

      <div className="rule ck-head-rule" />

      <div className="ck-board">
        <div className="ck-stamp" aria-hidden={!checked}>
          <span className="ck-stamp-main">四项已核对</span>
          <span className="ck-stamp-sub">→ 进入提交</span>
        </div>

        <ol className="ck-cards">
          {CARDS.map((card, i) => (
            <li
              key={card.id}
              className={`ck-card${checked ? " is-checked" : ""}`}
              data-index={card.id}
              style={{ "--ck-i": String(i) } as CSSProperties}
            >
              <div className="ck-card-head">
                <span className="ck-card-id hero-num">{card.id}</span>
                <span className="ck-card-tag">核对项</span>
              </div>
              <div className="rule ck-card-rule" />
              <ul className="ck-items">
                {card.items.map((item, j) => (
                  <li
                    key={item}
                    className="ck-item"
                    style={{ "--ck-j": String(j) } as CSSProperties}
                  >
                    <span className="ck-box" aria-hidden />
                    <span className="ck-text">{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
