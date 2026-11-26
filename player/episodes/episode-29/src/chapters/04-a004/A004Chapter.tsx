import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004Chapter.css";

const states = [
  "two-types-side-by-side",
  "shared-services-common",
  "scope-not-count",
] as const;
type A4State = (typeof states)[number];

const stateByStep: A4State[] = [
  "two-types-side-by-side",
  "shared-services-common",
  "scope-not-count",
];

export default function A004Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const shared = state !== "two-types-side-by-side";
  const clarified = state === "scope-not-count";

  return (
    <div className="a4-scene scene-pad" data-state={state}>
      <header className="a4-head">
        <h1 className="a4-title">按服务范围分两类</h1>
        <span className="a4-head-rule rule" aria-hidden />
      </header>

      <div className={`a4-compare${clarified ? " is-weak" : ""}`}>
        <div className="a4-rows">
          <article className="a4-row" data-row="industry">
            <span className="a4-idx">01</span>
            <p className="a4-line">行业型：<b>服务特定的行业</b></p>
            <div className={`a4-scope${shared ? " is-on" : ""}`}>
              <span className="a4-scope-label">服务覆盖范围</span>
              <span className="a4-scope-track" aria-hidden>
                <span className="a4-scope-bar" data-side="left" />
              </span>
            </div>
          </article>

          <article className="a4-row" data-row="general">
            <span className="a4-idx">02</span>
            <p className="a4-line">综合型：<b>覆盖两个及以上行业大类</b></p>
            <div className={`a4-scope${shared ? " is-on" : ""}`}>
              <span className="a4-scope-label">服务覆盖范围</span>
              <span className="a4-scope-track" aria-hidden>
                <span className="a4-scope-bar" data-side="right" />
              </span>
            </div>
          </article>
        </div>

        <div className="a4-pivot">
          <div className={`a4-common${shared ? " is-on" : ""}`} aria-hidden={!shared}>
            <p className="a4-common-kicker">两类都提供</p>
            <ul className="a4-common-list">
              <li>标识注册</li>
              <li>标识解析</li>
              <li>标识数据</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="a4-clarify" aria-hidden={!clarified}>
        <p className="a4-clarify-kicker">分类边界</p>
        <p className="a4-clarify-text">
          这个分类讲的是服务覆盖范围，不代表某个行业现在有多少节点。
        </p>
      </div>
    </div>
  );
}
