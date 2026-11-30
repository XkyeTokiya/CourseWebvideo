import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005Chapter.css";

export default function A005Chapter({ step }: ChapterStepProps) {
  const shown = [step >= 0, step >= 1, step >= 2, step >= 3];

  return (
    <div className="a5-scene scene-pad" data-step={step}>
      <header className="a5-head">
        <h1 className="a5-title">企业节点：体系的边界</h1>
        <span className="a5-head-rule rule" aria-hidden />
      </header>

      <div className="a5-grid">
        <article className={`a5-card card${shown[0] ? " is-on" : ""}`}>
          <p className="a5-label">定位</p>
          <p className="a5-hero">企业节点属于企业信息系统</p>
          <span className="a5-glyph" aria-hidden>
            <span className="a5-glyph-core" />
          </span>
        </article>

        <article className={`a5-card card${shown[1] ? " is-on" : ""}`}>
          <p className="a5-label">双向对接</p>
          <ul className="a5-links">
            <li>
              <span className="a5-dir" aria-hidden>
                ↑
              </span>
              <span className="a5-link-key">向上</span>
              <span className="a5-link-val">二级节点</span>
            </li>
            <li>
              <span className="a5-dir" aria-hidden>
                →
              </span>
              <span className="a5-link-key">向内</span>
              <span className="a5-link-val">企业业务系统 · 现场系统</span>
            </li>
          </ul>
        </article>

        <article className={`a5-card card${shown[2] ? " is-on" : ""}`}>
          <p className="a5-label">边界</p>
          <div className="a5-boundary" aria-hidden>
            <span className="a5-side">企业现场的真实对象</span>
            <span className="a5-wall">
              <span className="a5-bridge">→</span>
            </span>
            <span className="a5-side a5-side-right">标识服务体系</span>
          </div>
          <p className="a5-hero a5-hero-small">
            一道边界：一边是企业现场的真实对象，一边是标识服务体系；是把企业接进体系，而不是孤岛
          </p>
        </article>

        <article className={`a5-card card${shown[3] ? " is-on" : ""}`}>
          <p className="a5-label">合规</p>
          <p className="a5-rule-line">遵从企业自身的规定</p>
          <p className="a5-rule-line">
            遵从上级二级节点的编码规范、技术标准、管理规范、运营规范
          </p>
          <p className="a5-note">企业怎么组织自己的业务，可以自己安排</p>
          <p className="a5-rule-line a5-rule-strong">
            但内部系统再完善，也不能跳过编码和接入规则
          </p>
        </article>
      </div>
    </div>
  );
}
