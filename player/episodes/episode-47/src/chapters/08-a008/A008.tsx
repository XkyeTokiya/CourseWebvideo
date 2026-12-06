import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const states = ["chain-assembled", "chain-not-menu"] as const;

const LINKS = [
  { no: "01", name: "注册", duty: "建立身份关联", mark: "身份", glyph: "identity" },
  { no: "02", name: "解析", duty: "引向数据位置", mark: "定位", glyph: "resolve" },
  { no: "03", name: "业务管理", duty: "送进真实场景", mark: "使用", glyph: "business" },
  { no: "04", name: "数据管理", duty: "治理一路记录", mark: "记录", glyph: "records" },
  { no: "05", name: "运行监测", duty: "看整条链状态", mark: "观察", glyph: "monitor" },
] as const;

function LinkGlyph({ kind }: { kind: string }) {
  return (
    <span className={`a8-glyph is-${kind}`} aria-hidden>
      <span className={`a8-glyph-plot is-${kind}`}>
      {kind === "identity" && (
        <>
          <i className="a8-g a8-g-plate" />
          <i className="a8-g a8-g-code" />
          <i className="a8-g a8-g-joint" />
        </>
      )}
      {kind === "resolve" && (
        <>
          <i className="a8-g a8-g-code" />
          <i className="a8-g a8-g-dash" />
          <i className="a8-g a8-g-store" />
        </>
      )}
      {kind === "business" && (
        <>
          <i className="a8-g a8-g-tag" />
          <i className="a8-g a8-g-scene" />
          <i className="a8-g a8-g-arrow" />
        </>
      )}
      {kind === "records" && (
        <>
          <i className="a8-g a8-g-slip" />
          <i className="a8-g a8-g-slip is-2" />
          <i className="a8-g a8-g-slip is-3" />
          <i className="a8-g a8-g-rule" />
        </>
      )}
      {kind === "monitor" && (
        <>
          <i className="a8-g a8-g-frame" />
          <i className="a8-g a8-g-wave" />
          <i className="a8-g a8-g-dot" />
        </>
      )}
      </span>
    </span>
  );
}

export default function A008Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const notMenu = state === "chain-not-menu";

  return (
    <div className={`a8-scene scene-pad${notMenu ? " is-not-menu" : ""}`}>
      <header className="a8-head">
        <p className="a8-kicker">功能关系 · 五项不是五件事</p>
        <h1 className="a8-title">五项功能是一条链</h1>
      </header>

      <div className="a8-body">
        <section className="a8-anchor" aria-label="五项功能共享的对象锚点">
          <span className="a8-anchor-glyph" aria-hidden>
            <svg viewBox="0 0 48 48">
              <path d="M8 15 24 6l16 9v18L24 42 8 33z" />
              <path d="M8 15 24 24l16-9M24 24v18" />
            </svg>
          </span>
          <div className="a8-anchor-copy">
            <span className="a8-anchor-label">五项围绕同一个对象</span>
            <div className="a8-anchor-chips">
              <span>设备</span>
              <span>产品</span>
            </div>
          </div>
          <p className="a8-anchor-note">这条链从身份建立一路走到运行反馈</p>
        </section>

        <div className="a8-track" aria-hidden>
          <span className="a8-track-line" />
          {LINKS.map((link, i) => (
            <span
              key={link.no}
              className="a8-track-tick"
              style={{ "--a8-i": String(i) } as CSSProperties}
            />
          ))}
          <span className="a8-track-pulse" />
          <span className="a8-track-label">同一条轨道，依次咬合</span>
        </div>

        <section className="a8-chain" aria-label="五项功能的职责链">
          {LINKS.map((link, i) => (
            <article
              key={link.no}
              className="a8-seg"
              style={{ "--a8-i": String(i) } as CSSProperties}
            >
              <div className="a8-seg-head">
                <span className="a8-seg-no hero-num">{link.no}</span>
                <span className="a8-seg-mark">{link.mark}</span>
              </div>

              <LinkGlyph kind={link.glyph} />

              <div className="a8-seg-copy">
                <h2 className="a8-seg-name">{link.name}</h2>
                <p className="a8-seg-duty">{link.duty}</p>
              </div>

              {i < LINKS.length - 1 && (
                <span className="a8-chevron" aria-hidden>
                  <i />
                </span>
              )}
            </article>
          ))}
        </section>

        <section className="a8-bound" aria-label="链条而不是菜单">
          <span className="a8-bound-tag">范围</span>
          <div className="a8-bound-off">
            <span className="a8-bound-off-text">五个孤立的菜单</span>
            <svg className="a8-bound-slash" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden>
              <line x1="1" y1="4" x2="99" y2="20" pathLength="1" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <span className="a8-bound-arrow" aria-hidden>
            →
          </span>
          <p className="a8-bound-on">相互衔接的职责</p>
          <span className="a8-bound-slot" aria-hidden />
        </section>
      </div>
    </div>
  );
}
