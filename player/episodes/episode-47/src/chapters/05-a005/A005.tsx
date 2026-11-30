import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

const states = ["two-paths-established", "connection-bounded"] as const;

const MODULES = ["01", "02", "03", "04", "05"] as const;

export default function A005Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const bounded = state === "connection-bounded";

  return (
    <div className={`a5-scene scene-pad${bounded ? " is-bounded" : ""}`}>
      <header className="a5-head">
        <p className="a5-kicker">业务 · 标识怎么用</p>
        <h1 className="a5-title">业务管理：两条承接路径</h1>
      </header>

      <div className="a5-body">
        <div className="a5-paths">
          <section className="a5-path a5-path-left">
            <span className="a5-path-tag">路径一</span>
            <h2 className="a5-path-title">模块化扩展</h2>
            <p className="a5-path-note">按企业自己的需要，扩展业务功能</p>
            <div className="a5-modules">
              {MODULES.map((no, i) => (
                <span
                  key={no}
                  className="a5-mod"
                  style={{ "--a5-i": String(i) } as CSSProperties}
                >
                  <i className="a5-mod-tag">模块 {no}</i>
                  <i className="a5-mod-name">业务功能</i>
                  <i className="a5-mod-line" />
                  <i className="a5-mod-line is-short" />
                </span>
              ))}
              <span className="a5-mod is-add">
                <i className="a5-mod-plus">＋</i>
                <i className="a5-mod-add-note">按需扩展</i>
              </span>
            </div>
          </section>

          <div className="a5-or" aria-hidden>
            <span className="a5-or-line" />
            <span className="a5-or-badge">或</span>
            <span className="a5-or-line" />
          </div>

          <section className="a5-path a5-path-right">
            <span className="a5-path-tag">路径二</span>
            <h2 className="a5-path-title">中间件接入</h2>
            <p className="a5-path-note">不动原有系统，把标识能力接进去，再一步步迭代</p>
            <div className="a5-bridge">
              <span className="a5-bridge-box is-system">原有信息系统</span>
              <span className="a5-bridge-wire is-first" aria-hidden />
              <span className="a5-bridge-box is-middleware">
                <i className="a5-mw-tag">衔接程序</i>
                中间件
              </span>
              <span className="a5-bridge-wire is-second" aria-hidden />
              <span className="a5-bridge-box is-ident">标识能力</span>
            </div>
            <p className="a5-bridge-note">中间件搭在原有系统与标识能力之间</p>
          </section>
        </div>

        <div className={`a5-pivot${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
          <span className="a5-pivot-line" aria-hidden />
          <span className="a5-pivot-tag is-left">标识能力</span>
          <span className="a5-pivot-plate">
            <span className="a5-pivot-kicker">业务管理的价值</span>
            <span className="a5-pivot-name">连接边界</span>
          </span>
          <span className="a5-pivot-tag is-right">业务场景</span>
          <span className="a5-pivot-note">
            不规定所有企业用同一套模块，企业接哪些场景，自己决定
          </span>
        </div>
      </div>
    </div>
  );
}
