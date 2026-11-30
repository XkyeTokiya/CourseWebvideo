import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./SchemaSource.css";
import m002 from "./assets/M002.png";

const states = [
  "schema-source-locked",
  "data-entry-authorized",
  "table-not-sample",
] as const;

const CHECKS = ["字段有哪些", "数据类型", "哪些必填", "唯一性约束"] as const;

export default function SchemaSource({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="sc-scene scene-pad" data-state={state}>
      <header className="sc-head">
        <h1 className="sc-title">
          请求数据：唯一来源是 <em>schema</em>
        </h1>
        <div className="sc-rule rule" />
      </header>

      <div className="sc-main">
        <figure className="sc-photo">
          <img src={m002} alt="占位图：对照接口文档整理请求数据的工作场景" />
          <figcaption className="sc-photo-cap">
            <span>对照文档整理请求数据</span>
            <span>示意</span>
          </figcaption>
        </figure>

        <div className="sc-rail">
          <section className="sc-source card">
            <div className="sc-source-head">
              <p className="sc-kicker">唯一来源</p>
              <p className="sc-source-name">当期文档的请求 schema</p>
            </div>

            <div className="sc-checks">
              {CHECKS.map((check, index) => (
                <div
                  key={check}
                  className="sc-check"
                  style={{ "--sc-i": index } as CSSProperties}
                >
                  <span className="sc-check-box" aria-hidden="true">✓</span>
                  <span className="sc-check-label">{check}</span>
                </div>
              ))}
            </div>

            <div className="sc-fill">
              <span className="sc-fill-arrow" aria-hidden="true">↓</span>
              <span>看完四项，再填<strong>授权的测试数据</strong></span>
            </div>
          </section>

          <section className="sc-table card">
            <div className="sc-compare">
              <div className="sc-compare-side">
                <span className="sc-glyph sc-glyph--table" aria-hidden="true">
                  <i /><i /><i /><i /><i /><i />
                </span>
                <span className="sc-compare-name">建模数据表</span>
                <span className="sc-compare-sub">设计上的组织方式</span>
              </div>

              <span className="sc-neq" aria-hidden="true">≠</span>

              <div className="sc-compare-side">
                <span className="sc-glyph sc-glyph--doc" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="sc-compare-name">可提交样例</span>
                <span className="sc-compare-sub">当前环境能直接提交</span>
              </div>
            </div>

            <p className="sc-exact">
              建模时用到的数据表，说的是设计上的组织方式，不等于当前环境可以直接提交的样例
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
