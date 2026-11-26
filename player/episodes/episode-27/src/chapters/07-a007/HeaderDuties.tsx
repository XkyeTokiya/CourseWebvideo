import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./HeaderDuties.css";

const states = [
  "auth-header-defined",
  "content-header-defined",
  "headers-parallel",
] as const;

export default function HeaderDuties({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="hd-scene scene-pad" data-state={state}>
      <header className="hd-head">
        <h1 className="hd-title">
          两个请求头，<em>各管各的</em>
        </h1>
        <div className="hd-rule rule" />
      </header>

      <div className="hd-pair">
        <section className="hd-card card">
          <div className="hd-card-head">
            <span className="hd-name">Authorization</span>
            <span className="hd-badge">身份</span>
          </div>

          <div className="hd-code">
            <span className="hd-code-key">Bearer</span>
            <span className="hd-code-dots" aria-label="Token 值已遮挡">••••••••</span>
          </div>

          <p className="hd-exact">
            Authorization：按文档采用 Bearer 写法，后面空格再跟 Token；表明调用者是谁
          </p>

          <div className="hd-role">
            <span className="hd-role-word">调用者</span>
            <span className="hd-role-ask">是谁</span>
          </div>
        </section>

        <div className="hd-divider" aria-hidden="true">
          <span className="hd-divider-line" />
          <span className="hd-divider-tag">≠</span>
        </div>

        <section className="hd-card hd-card--right card">
          <div className="hd-card-head">
            <span className="hd-name">Content-Type</span>
            <span className="hd-badge hd-badge--format">格式</span>
          </div>

          <div className="hd-code">
            <span className="hd-code-value">application/json</span>
          </div>

          <p className="hd-exact">
            Content-Type 填内容类型：application/json 表示请求主体按 JSON 来解析
          </p>

          <div className="hd-role">
            <span className="hd-role-word">主体</span>
            <span className="hd-role-ask">按什么解析</span>
          </div>
        </section>
      </div>

      <div className="hd-take">
        <span>一个管身份</span>
        <span className="hd-take-plus" aria-hidden="true">+</span>
        <span>一个管格式</span>
      </div>
    </div>
  );
}
