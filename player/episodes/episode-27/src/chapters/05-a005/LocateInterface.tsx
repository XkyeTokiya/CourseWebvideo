import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./LocateInterface.css";

const states = [
  "interface-located",
  "mode-selected",
  "page-authoritative",
] as const;

export default function LocateInterface({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="lo-scene scene-pad" data-state={state}>
      <header className="lo-head">
        <h1 className="lo-title">定位接口，选调试模式</h1>
        <div className="lo-rule rule" />
      </header>

      <div className="lo-main">
        <div className="lo-chain">
          <span className="lo-rail" aria-hidden="true" />

          <div className="lo-node lo-node--project">
            <span className="lo-marker" aria-hidden="true">01</span>
            <div className="lo-node-body">
              <div className="lo-project-plate">项目</div>
              <p className="lo-node-note">接口不是散落的，它由项目承载</p>
            </div>
          </div>

          <div className="lo-node lo-node--entry">
            <span className="lo-marker" aria-hidden="true">02</span>
            <div className="lo-entry card">
              <div className="lo-entry-head">
                <span className="lo-entry-name">接口条目</span>
                <span className="lo-entry-tag">调试挂在这里</span>
              </div>
              <div className="lo-fields">
                <div className="lo-field">
                  <span className="lo-field-label">方法</span>
                  <span className="lo-field-slot" />
                </div>
                <div className="lo-field">
                  <span className="lo-field-label">目标地址</span>
                  <span className="lo-field-slot" />
                </div>
              </div>
            </div>
          </div>

          <div className="lo-node lo-node--debug">
            <span className="lo-marker lo-marker--accent" aria-hidden="true">03</span>
            <div className="lo-node-body lo-debug-row">
              <span className="lo-debug-tag">调试</span>
              <p className="lo-node-note">落在这个条目下</p>
            </div>
          </div>
        </div>

        <aside className="lo-modes">
          <div className="lo-void" aria-hidden="true">?</div>

          <div className="lo-modes-head">
            <span className="lo-kicker">同一页面的两种模式</span>
          </div>

          <section className="lo-mode lo-mode--doc">
            <div className="lo-mode-head">
              <span className="lo-mode-name">文档模式</span>
              <span className="lo-mode-mark">参考</span>
            </div>
            <p className="lo-mode-line">解释接口长什么样</p>
          </section>

          <section className="lo-mode lo-mode--debug">
            <div className="lo-mode-head">
              <span className="lo-mode-name">调试模式</span>
              <span className="lo-mode-mark lo-mode-mark--on">当前入口</span>
            </div>
            <p className="lo-mode-line">装配请求，把请求发出去</p>
          </section>

          <p className="lo-exact">
            文档模式负责解释接口长什么样；调试模式才允许在受控环境里装配请求、把请求发出去
          </p>
        </aside>
      </div>

      <div className="lo-note">
        <div className="lo-note-part">
          <span className="lo-note-kicker">以当期页面为准</span>
          <span className="lo-note-line">模式、入口、按钮长什么样，不按印象猜</span>
        </div>
        <span className="lo-note-arrow" aria-hidden="true">→</span>
        <div className="lo-note-part lo-note-part--fallback">
          <span className="lo-note-kicker">找不到目标接口</span>
          <span className="lo-note-line">回到当期文档确认，不凭方法名瞎猜</span>
        </div>
      </div>
    </div>
  );
}
