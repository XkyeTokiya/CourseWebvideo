import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";
import m002 from "./assets/M002.png";

const states = ["identity-attached", "capabilities-extended"] as const;
type A005State = (typeof states)[number];

function OnlineGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="a5-cap-glyph" aria-hidden>
      <circle cx="24" cy="34" r="3.2" />
      <path d="M15 26 A13 13 0 0 1 33 26" />
      <path d="M9 18 A22 22 0 0 1 39 18" />
      <path d="M3 10 A31 31 0 0 1 45 10" />
    </svg>
  );
}

function SecureGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="a5-cap-glyph" aria-hidden>
      <path d="M24 5 L40 11 V22 C40 32 33 39 24 43 C15 39 8 32 8 22 V11 Z" />
      <path d="M16 23 L21 28 L31 17" />
    </svg>
  );
}

/** 关联：两个对象被连在一起 */
function LinkGlyph() {
  return (
    <svg viewBox="0 0 56 56" className="a5-item-glyph" aria-hidden>
      <rect x="7" y="18" width="22" height="20" />
      <rect x="27" y="18" width="22" height="20" />
      <path d="M17 28 H39" />
    </svg>
  );
}

/** 身份：承载标识的身份牌 */
function IdentityGlyph() {
  return (
    <svg viewBox="0 0 56 56" className="a5-item-glyph" aria-hidden>
      <path d="M10 14 H38 L46 22 V44 H10 Z" />
      <path d="M17 26 H35 M17 34 H29" />
      <circle cx="17" cy="40" r="1.6" className="is-fill" />
    </svg>
  );
}

export default function A005Chapter({ step }: ChapterStepProps) {
  const state: A005State = states[step] ?? states[states.length - 1]!;
  const extended = state === "capabilities-extended";

  return (
    <div className={`a5-scene scene-pad is-${state}`}>
      <header className="a5-head">
        <p className="a5-kicker">再往上一层 · 主动标识载体</p>
        <h1 className="a5-title">
          载体：设备的<em>身份关联点</em>
        </h1>
      </header>

      <div className="a5-main">
        <figure className="a5-media">
          <div className="a5-frame">
            <img
              className="a5-photo"
              src={m002}
              alt="主动标识载体与终端设备近景示意（占位图，待替换为正式场景图）"
            />
            <span className="a5-frame-tag">主动标识载体</span>
            <span className="a5-frame-cap">近景示意 · 占位图待替换</span>
          </div>

          <div className="a5-assoc" aria-label="载体与终端设备的关联">
            <span className="a5-assoc-tag">关联</span>
            <span className="a5-assoc-node">终端设备</span>
            <span className="a5-assoc-line" aria-hidden>
              <i />
            </span>
            <span className="a5-assoc-node is-carrier">主动标识载体</span>
          </div>
        </figure>

        <aside className="a5-rail" aria-label="载体的关联、身份与能力">
          <span className={`a5-spine${extended ? " is-full" : ""}`} aria-hidden />

          <article className="a5-item is-on">
            <span className="a5-item-marker" aria-hidden />
            <span className="a5-item-idx hero-num">01</span>
            <div className="a5-item-body">
              <p className="a5-item-kicker">关联</p>
              <p className="a5-item-text">载体和终端设备关联在一起</p>
            </div>
            <span className="a5-item-glyph-wrap">
              <LinkGlyph />
            </span>
          </article>

          <article className="a5-item is-on">
            <span className="a5-item-marker" aria-hidden />
            <span className="a5-item-idx hero-num">02</span>
            <div className="a5-item-body">
              <p className="a5-item-kicker">身份</p>
              <p className="a5-item-text">
                设备的身份，也就是工业互联网标识，由载体来承载
              </p>
            </div>
            <span className="a5-item-glyph-wrap">
              <IdentityGlyph />
            </span>
          </article>

          <article className={`a5-item${extended ? " is-on" : ""}`} aria-hidden={!extended}>
            <span className="a5-item-marker" aria-hidden />
            <span className="a5-item-idx hero-num">03</span>
            {extended ? (
              <div className="a5-item-body">
                <p className="a5-item-kicker">能力</p>
                <p className="a5-item-text">能主动发起连接，也承载安全材料</p>
                <div className="a5-caps">
                  <span className="a5-cap">
                    <OnlineGlyph />
                    主动联网
                  </span>
                  <span className="a5-cap">
                    <SecureGlyph />
                    安全材料
                  </span>
                </div>
                <p className="a5-item-foot">联网承载可由终端提供</p>
              </div>
            ) : (
              <p className="a5-item-ghost">能力 · 待展开</p>
            )}
          </article>
        </aside>
      </div>
    </div>
  );
}
