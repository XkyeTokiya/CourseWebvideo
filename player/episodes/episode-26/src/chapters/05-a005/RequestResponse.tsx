import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./RequestResponse.css";

const states = [
  "roundtrip-established",
  "roles-recap-settled",
  "response-boundary",
] as const;

const PARTS = ["方法", "目标", "请求头", "请求数据"] as const;

const ROLES = [
  { key: "目标", value: "指向要访问的资源" },
  { key: "方法", value: "表达这次操作的意图" },
  { key: "请求头", value: "按要求提供认证或内容类型" },
  { key: "请求数据", value: "按需承载业务输入" },
  { key: "响应", value: "把处理结果带回调用方" },
] as const;

export default function RequestResponse({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="rt-scene scene-pad" data-state={state}>
      <h1 className="rt-title">一次交互：请求与响应</h1>

      <div className="rt-main">
        <section className="rt-band" aria-label="请求、处理与响应">
          <div className="rt-req">
            <p className="rt-band-head">请求</p>
            <div className="rt-parts">
              {PARTS.map((part, index) => (
                <span
                  key={part}
                  className="rt-part"
                  style={{ "--rt-i": index } as CSSProperties}
                >
                  {part}
                </span>
              ))}
            </div>
          </div>

          <div className="rt-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 56">
              <line className="rt-arrow-line" x1="12" y1="0" x2="12" y2="44" />
              <path className="rt-arrow-head" d="M4 37l8 9 8-9" />
            </svg>
            <span className="rt-dot rt-dot-in" />
          </div>

          <div className="rt-node">
            <span className="rt-node-name">二级节点</span>
            <span className="rt-node-sub">按接口定义接收与处理</span>
          </div>

          <div className="rt-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 56">
              <line className="rt-arrow-line" x1="12" y1="0" x2="12" y2="44" />
              <path className="rt-arrow-head" d="M4 37l8 9 8-9" />
            </svg>
            <span className="rt-dot rt-dot-out" />
          </div>

          <div className="rt-resp">
            <p className="rt-band-head">响应</p>
            <p className="rt-resp-line">按文档返回结果</p>
          </div>
        </section>

        <aside className="rt-notes" aria-label="各层职责">
          <ul className="rt-role-list">
            {ROLES.map((role, index) => (
              <li
                key={role.key}
                className="rt-role"
                style={{ "--rt-i": index } as CSSProperties}
              >
                <span className="rt-role-key">{role.key}</span>
                <span className="rt-role-value">{role.value}</span>
              </li>
            ))}
          </ul>

          <p className="rt-boundary">
            响应具体包含什么，同样要看<strong>接口文档</strong>，不能凭想象补齐。
          </p>
        </aside>
      </div>
    </div>
  );
}
