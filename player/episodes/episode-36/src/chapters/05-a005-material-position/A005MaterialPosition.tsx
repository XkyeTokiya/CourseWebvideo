import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A005MaterialPosition.css";

const STATES = [
  "two-threads-raised",
  "surfaces-compared",
  "contact-drives-choice",
  "order-locked",
] as const;

const FORMS = ["平整表面", "弧面", "包装边缘"] as const;

export default function A005MaterialPosition({ step }: ChapterStepProps) {
  const state = STATES[step] ?? STATES[STATES.length - 1];
  const formsIn = state !== "two-threads-raised";
  const contactIn =
    state === "contact-drives-choice" || state === "order-locked";
  const orderIn = state === "order-locked";

  return (
    <div className="a5-root scene-pad">
      <header className="a5-head">
        <h1 className="a5-title">材质和张贴位置，随附着物一起决定</h1>
      </header>

      <div className="a5-body">
        <figure className="a5-image card">
          <img
            className="a5-photo"
            src={m002}
            alt="工作台上从左到右并排三组附着形态：平整钢板与纸板上的空白标签、圆柱金属罐弧面上顺着曲率贴的标签、瓦楞纸箱折边上跨棱的标签"
          />
          <figcaption className="a5-ph">平面、弧面与包装边缘现场</figcaption>
        </figure>

        <div className="a5-rail">
          <article className="a5-item card">
            <p className="a5-item-kicker">
              <span className="hero-num">01</span>牵动两件事
            </p>
            <p className="a5-item-line">
              这层关系，牵动<strong>用什么材质</strong>、<strong>贴在什么位置</strong>。
            </p>
            <div className={`a5-forms${formsIn ? " is-in" : ""}`}>
              {FORMS.map((f, i) => (
                <span
                  key={f}
                  className="a5-form"
                  style={{ "--a5-i": String(i) } as CSSProperties}
                >
                  {f}
                </span>
              ))}
            </div>
            <p className={`a5-forms-note${formsIn ? " is-in" : ""}`}>
              同一个标识内容，要考虑的东西不一样。
            </p>
          </article>

          <article className={`a5-item card${contactIn ? " is-in" : ""}`}>
            <p className="a5-item-kicker">
              <span className="hero-num">02</span>接触方式
            </p>
            <p className="a5-item-line">接触方式变了，合适的材质和位置也跟着变。</p>
          </article>

          <article className={`a5-item card${orderIn ? " is-in" : ""}`}>
            <p className="a5-item-kicker">
              <span className="hero-num">03</span>决定顺序
            </p>
            <p className="a5-item-line">材质和位置，跟着附着物一起定下来。</p>
            <p className="a5-contrast">
              <span className="a5-contrast-wrong">先定好材质，再去找地方贴</span>
              <span className="a5-contrast-verdict">这个顺序，是反的</span>
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
