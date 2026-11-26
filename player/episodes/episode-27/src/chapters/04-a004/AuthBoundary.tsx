import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./AuthBoundary.css";

const states = ["approved-set", "excluded-inputs", "boundary-enforced"] as const;

const EXCLUDED = [
  "公网地址",
  "项目名称",
  "示例参数",
  "别人的 Token",
  "截图",
] as const;

export default function AuthBoundary({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="bd-scene scene-pad" data-state={state}>
      <header className="bd-head">
        <h1 className="bd-title">
          先把<em>边界</em>划清楚
        </h1>
        <div className="bd-rule rule" />
      </header>

      <div className="bd-main">
        <section className="bd-approved card">
          <div className="bd-approved-head">
            <p className="bd-kicker">可以使用</p>
            <span className="bd-seal" aria-hidden="true">✓</span>
          </div>
          <p className="bd-approved-line">
            只能使用获得授权的测试环境、当期接口文档和测试账号
          </p>
          <p className="bd-approved-foot">三样来源，都在授权范围内</p>
        </section>

        <section className="bd-exclude">
          <div className="bd-exclude-head">
            <p className="bd-kicker bd-kicker--danger">不能直接当输入</p>
            <span className="bd-exclude-count">5 类</span>
          </div>

          <div className="bd-void" aria-hidden="true">?</div>

          <div className="bd-items">
            {EXCLUDED.map((item, index) => (
              <div
                key={item}
                className="bd-item"
                style={{ "--bd-i": index } as CSSProperties}
              >
                <span className="bd-item-dot" aria-hidden="true" />
                <span className="bd-item-name">{item}</span>
                <span className="bd-item-flag">未核验</span>
              </div>
            ))}
          </div>

          <p className="bd-return">
            <span aria-hidden="true">↺</span> 只能在授权环境里重新核验
          </p>
        </section>
      </div>

      <div className="bd-take">
        公网地址、项目名称、示例参数、别人的 Token 和截图不能直接当输入；没经过核验的地址和参数一律不采用
      </div>
    </div>
  );
}
