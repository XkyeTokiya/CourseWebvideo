import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A008RoundRectLayouts.css";

const STATES = [
  "example-placed",
  "dual-purpose-noted",
  "variety-acknowledged",
  "example-bounded",
] as const;

export default function A008RoundRectLayouts({ step }: ChapterStepProps) {
  const state = STATES[step] ?? STATES[STATES.length - 1];
  const dualIn = state !== "example-placed";
  const focus = state === "variety-acknowledged" || state === "example-bounded";
  const bounded = state === "example-bounded";

  return (
    <div className="a8-root scene-pad">
      <header className={`a8-head${focus ? " is-focal" : ""}`}>
        <h1 className="a8-title">同一类设计任务，可以有不同的版面</h1>
      </header>

      <div className="a8-body">
        <figure className="a8-image card">
          <img
            className="a8-original"
            src={m004}
            alt="教材原图：图 4-7 汽车行业标识载体设计示例"
          />
          <figcaption className="a8-original-caption">教材原图 · 图4-7</figcaption>
        </figure>

        <div className="a8-rail">
          <article className="a8-item card">
            <p className="a8-item-kicker">例子来源</p>
            <p className="a8-item-line">汽车行业的标识载体设计示例</p>
          </article>

          <article className="a8-item card">
            <p className="a8-item-kicker">两种版式</p>
            <p className="a8-item-line">左边用的是圆形版式，右边用的是长方形版式</p>
          </article>

          <article className={`a8-item card${dualIn ? " is-in" : ""}`}>
            <p className="a8-item-kicker">共同点</p>
            <p className="a8-item-line">两种版式，都同时考虑了营销和防伪。</p>
          </article>

          <article className={`a8-item a8-bound card${bounded ? " is-in" : ""}`}>
            <p className="a8-bound-line">
              不是圆形比长方形好——也不是能直接搬到所有产品上的尺寸答案。
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
