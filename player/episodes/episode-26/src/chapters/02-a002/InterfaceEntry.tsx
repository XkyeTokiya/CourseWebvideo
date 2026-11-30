import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./InterfaceEntry.css";

const states = ["name-established", "entry-roles-settled"] as const;

const CALLERS = ["你的应用", "不同的系统", "平台"] as const;
const ABBR = ["A", "P", "I"] as const;

export default function InterfaceEntry({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="api-scene scene-pad" data-state={state}>
      <header className="api-head">
        <h1 className="api-title">接口：一个共同入口</h1>
      </header>

      <div className="api-main">
        <section className="api-def" aria-label="接口的名称与全称">
          <p className="api-term">
            应用程序接口 <span className="api-term-api">API</span>：
            <span className="api-term-en">Application Programming Interface</span>
          </p>

          <div className="api-def-rule" aria-hidden="true" />

          <div className="api-abbr">
            <span className="api-abbr-label">缩写</span>
            <span className="api-abbr-word" aria-label="API">
              {ABBR.map((char, index) => (
                <span
                  key={char}
                  className="api-abbr-char"
                  style={{ "--api-i": index } as CSSProperties}
                >
                  {char}
                </span>
              ))}
            </span>
          </div>
        </section>

        <section className="api-side" aria-label="接口的角色与使用方">
          <p className="api-claim">
            <span className="api-claim-lead">它是</span>
            <span className="api-claim-core">可以被系统调用的共同入口</span>，
            <span className="api-claim-neg">不是一个软件页面</span>。
          </p>

          <div className="api-flow">
            <div className="api-callers">
              {CALLERS.map((caller, index) => (
                <div
                  key={caller}
                  className="api-caller"
                  style={{ "--api-i": index } as CSSProperties}
                >
                  <span className="api-caller-dot" aria-hidden="true" />
                  <span className="api-caller-text">{caller}</span>
                </div>
              ))}
            </div>

            <svg
              className="api-wires"
              viewBox="0 0 756 132"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="api-wire"
                pathLength="1"
                d="M121 0 C121 72 378 58 378 130"
                style={{ "--api-i": 0 } as CSSProperties}
              />
              <path
                className="api-wire"
                pathLength="1"
                d="M378 0 L378 130"
                style={{ "--api-i": 1 } as CSSProperties}
              />
              <path
                className="api-wire"
                pathLength="1"
                d="M635 0 C635 72 378 58 378 130"
                style={{ "--api-i": 2 } as CSSProperties}
              />
            </svg>

            <div className="api-gate">
              <span className="api-gate-text">共同入口</span>
            </div>

            <div className="api-out" aria-hidden="true">
              <svg viewBox="0 0 26 64">
                <line className="api-out-line" x1="13" y1="0" x2="13" y2="52" />
                <path className="api-out-head" d="M5 45 13 55 21 45" />
              </svg>
              <span className="api-out-dot" />
            </div>

            <div className="api-service">
              <span className="api-service-text">二级节点的功能和服务</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
