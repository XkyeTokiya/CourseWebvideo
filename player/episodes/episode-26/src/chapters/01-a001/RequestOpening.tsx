import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./RequestOpening.css";
import m001 from "./assets/M001.png";

const states = [
  "scene-question-posed",
  "requirements-chained",
  "question-dominant",
] as const;

const FIELDS = ["访问什么", "用什么方法", "身份信息", "数据格式"] as const;

export default function RequestOpening({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="ro-scene scene-pad" data-state={state}>
      <header className="ro-head">
        <h1 className="ro-title">
          <span className="ro-title-main">二级节点 OpenAPI</span>
          <span className="ro-title-sub">一次请求包含什么</span>
        </h1>
        <div className="ro-head-rule rule" />
      </header>

      <div className="ro-main">
        <figure className="ro-photo">
          <img src={m001} alt="工程师在双屏工位前查阅接口文档，屏幕内容不可读" />
          <figcaption className="ro-photo-cap">调用前 · 先查阅接口文档</figcaption>
        </figure>

        <div className="ro-side">
          <p className="ro-scenario">
            企业的应用要调用<em>二级节点</em>的一项服务
          </p>
          <p className="ro-ask">
            <span>这个应用该怎么开口？</span>
          </p>
        </div>
      </div>

      <section className="ro-request" aria-label="一次请求需要交代的内容">
        <p className="ro-request-tag">一次请求</p>
        <div className="ro-request-row">
          <div className="ro-fields">
            {FIELDS.map((field, index) => (
              <div
                key={field}
                className="ro-field"
                style={{ "--ro-i": index } as CSSProperties}
              >
                <span className="ro-field-text">{field}</span>
              </div>
            ))}
          </div>

          <div className="ro-flow" aria-hidden="true">
            <svg viewBox="0 0 64 24">
              <line className="ro-flow-line" x1="1" y1="12" x2="50" y2="12" />
              <path className="ro-flow-head" d="M43 4.5 52 12l-9 7.5" />
            </svg>
            <span className="ro-flow-dot" />
          </div>

          <div className="ro-node">
            <span className="ro-node-dot" aria-hidden="true" />
            <span className="ro-node-text">二级节点</span>
          </div>
        </div>
        <p className="ro-return">接收方按约定处理请求并返回结果</p>
      </section>

      <div className="ro-question">
        <div className="ro-question-rule" />
        <p className="ro-question-text">
          一次请求到底是<em className="ro-em">怎么组织</em>的？
        </p>
      </div>
    </div>
  );
}
