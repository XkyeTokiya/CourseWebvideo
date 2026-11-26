import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./TokenBoundary.css";

const states = ["claim-posed", "token-rule-stated", "inference-boundary"] as const;

const LIFECYCLE = ["先获取", "携带", "过期"] as const;

export default function TokenBoundary({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="tk-scene scene-pad" data-state={state}>
      <h1 className="tk-title">带上 Token 不等于成功</h1>

      <section className="tk-claim" aria-label="核心判断">
        <p className="tk-claim-line">
          <span className="tk-claim-part">请求头里带着 Token</span>
          <span className="tk-neq" aria-hidden="true">
            ≠
          </span>
          <span className="tk-claim-end">请求一定成功</span>
        </p>
      </section>

      <div className="tk-main">
        <section className="tk-loop" aria-label="示例 Token 的获取与有效期">
          <div className="tk-steps">
            {LIFECYCLE.map((item, index) => (
              <div key={item} className="tk-step-group">
                <span className="tk-step" style={{ "--tk-i": index } as CSSProperties}>
                  {item}
                </span>
                {index < LIFECYCLE.length - 1 && (
                  <span className="tk-step-arrow" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="tk-return" aria-hidden="true">
            <svg viewBox="0 0 1000 120" preserveAspectRatio="none">
              <path className="tk-return-path" pathLength="1" d="M776 0 C776 96 224 96 224 0" />
              <path className="tk-return-head" d="M212 16 224 0 236 16" />
            </svg>
            <span className="tk-return-label">过期后重新获取</span>
          </div>
        </section>

        <aside className="tk-notes" aria-label="有效期规则与推断边界">
          <p className="tk-rule">
            具体有效期多长、认证有什么要求，都以<strong>当期接口文档</strong>为准。
          </p>

          <div className="tk-bound">
            <p className="tk-bound-line">
              <span className="tk-bound-row">
                看到 <b>POST</b> 不能推断具体字段；
              </span>
              <span className="tk-bound-row">
                看到 <b>application/json</b> 不能推断全部属性；
              </span>
              <span className="tk-bound-row">
                方法、认证头、内容类型不能替代字段和业务结果。
              </span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
