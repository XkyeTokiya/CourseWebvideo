import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./HttpRest.css";

const states = ["convention-defined", "methods-mapped", "method-boundary"] as const;

const METHODS = [
  { name: "GET", intent: "读取资源" },
  { name: "POST", intent: "提交数据" },
  { name: "PUT", intent: "更新" },
  { name: "DELETE", intent: "删除" },
] as const;

export default function HttpRest({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="hp-scene scene-pad" data-state={state}>
      <h1 className="hp-title">HTTP 传输与 REST 约定</h1>

      <div className="hp-cards">
        <section className="hp-card hp-conv" aria-label="HTTP 与 REST 的定义">
          <div className="hp-conv-hero">
            <div className="hp-token">
              <span className="hp-token-word">HTTP</span>
              <span className="hp-token-role">网络传输协议</span>
            </div>
            <div className="hp-token">
              <span className="hp-token-word">REST</span>
              <span className="hp-token-role">设计接口的约定</span>
            </div>
          </div>
          <p className="hp-conv-line">
            HTTP 是一种网络传输协议；REST 是一套设计接口的约定。
          </p>
        </section>

        <section className="hp-card hp-methods" aria-label="常见方法与请求意图">
          <p className="hp-methods-head">方法表达请求意图</p>
          <ul className="hp-method-list">
            {METHODS.map((method, index) => (
              <li
                key={method.name}
                className="hp-method"
                style={{ "--hp-i": index } as CSSProperties}
              >
                <span className="hp-method-name">{method.name}</span>
                <span className="hp-method-wire" aria-hidden="true" />
                <span className="hp-method-intent">{method.intent}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="hp-card hp-bound" aria-label="方法与文档边界">
          <svg className="hp-doc" viewBox="0 0 190 232" fill="none" aria-hidden="true">
            <path className="hp-doc-sheet" d="M24 10h108l34 34v178H24z" />
            <path className="hp-doc-fold" d="M132 10v34h34" />
            <path className="hp-doc-line" d="M52 92h86" />
            <path className="hp-doc-line" d="M52 124h86" />
            <path className="hp-doc-line" d="M52 156h54" />
            <g className="hp-doc-check">
              <circle cx="139" cy="192" r="24" />
              <path d="M129 192l7 8 14-16" />
            </g>
          </svg>
          <p className="hp-bound-line">
            某个接口允许哪些方法以实际文档为准；方法名推断不了字段，也推断不了业务规则。
          </p>
        </section>
      </div>
    </div>
  );
}
