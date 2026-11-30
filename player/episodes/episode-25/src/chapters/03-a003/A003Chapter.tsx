import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003Chapter.css";

const states = [
  "do-defined",
  "ido-defined",
  "distinction-stated",
  "boundary-held",
] as const;

export default function A003Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const bothDefined = state !== "do-defined";
  const distinction = state !== "do-defined" && state !== "ido-defined";
  const boundary = state === "boundary-held";

  return (
    <div className="a3-scene scene-pad" data-state={state}>
      <header className="a3-head">
        <h1 className="a3-title">
          从数字对象到<em>可识别数字对象</em>
        </h1>
        <div className="rule a3-head-rule" />
      </header>

      <div className="a3-ladder">
        <article className="a3-def a3-def-do">
          <div className="a3-def-body">
            <p className="a3-abbr">
              <span className="a3-abbr-code">DO</span>
              <span className="a3-abbr-cn">数字对象</span>
            </p>
            <p className="a3-def-line">
              数字对象：数字世界里可以被唯一标识、可以被处理的数据实体
            </p>
          </div>
        </article>

        <div className={`a3-link${bothDefined ? " is-on" : ""}`} aria-hidden="true">
          <span className="a3-link-rail" />
          <span className="a3-link-word">进一步</span>
        </div>

        <article className={`a3-def a3-def-ido${bothDefined ? " is-on" : ""}`}>
          <div className="a3-def-body">
            <p className="a3-abbr">
              <span className="a3-abbr-code">IDO</span>
              <span className="a3-abbr-cn">可识别数字对象</span>
            </p>
            <p className="a3-def-line">
              可识别数字对象：网络空间中用参数、属性等信息描述、可以被访问的对象
            </p>
          </div>
        </article>
      </div>

      <section className={`a3-terminal${distinction ? " is-on" : ""}`}>
        <div className="a3-part a3-part-role">
          <p className="a3-part-tag">分工</p>
          <p className="a3-part-line">
            数字对象强调<strong>能处理</strong>；可识别数字对象进一步回答
            <strong>怎样找到它、怎么理解它</strong>
          </p>
        </div>

        <span className="a3-divider" aria-hidden="true" />

        <div className={`a3-part a3-part-edge${boundary ? " is-on" : ""}`}>
          <p className="a3-part-tag a3-part-tag-warning">概念边界</p>
          <p className="a3-edge-line">
            可识别数字对象不等于
            <span className="a3-reject" data-index="0">
              某个具体的软件对象
            </span>
            ，也不等于
            <span className="a3-reject" data-index="1">
              接口资源
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}
