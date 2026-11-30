import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const STATE_BY_STEP = [
  "registrar-established",
  "registration-linked",
  "precondition-bounded",
] as const;

type A003State = (typeof STATE_BY_STEP)[number];

function FingerprintGlyph() {
  return (
    <svg className="a3-glyph a3-fingerprint" viewBox="0 0 64 64" aria-hidden>
      <path d="M20 42 C15 36 15 27 20 21 C26 14 38 14 44 21" />
      <path d="M25 45 C21 40 21 32 25 27 C30 21 38 21 42 27" />
      <path d="M30 47 C28 43 28 37 30 34 C33 30 38 31 40 35" />
      <path d="M35 49 C35 44 35 40 37 38" />
    </svg>
  );
}

export default function A003({ step }: ChapterStepProps) {
  const state: A003State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const linked = state !== "registrar-established";
  const bounded = state === "precondition-bounded";

  return (
    <div className={`a3-scene scene-pad a3-${state}`}>
      <header className="a3-head">
        <p className="a3-eyebrow">注册</p>
        <h1 className="a3-title">把编码带进管理链条</h1>
        <p className="a3-lede">身份有了，接着是注册。</p>
      </header>

      <section className="a3-sheet">
        <div className="a3-row a3-condition is-on">
          <div className="a3-stage">
            <span className="a3-stage-num hero-num">01</span>
            <span className="a3-stage-label">办理</span>
            <span className="a3-stage-dot" aria-hidden />
          </div>

          <div className="a3-band">
            <div className="a3-flow">
              <div className="a3-actors">
                <span className="a3-chip">企业</span>
                <span className="a3-chip">用户</span>
              </div>
              <span className="a3-arrow" aria-hidden>
                →
              </span>
              <div className="a3-registrars">
                <span className="a3-chip a3-chip-wide">注册管理机构</span>
                <span className="a3-chip a3-chip-wide">注册服务机构</span>
              </div>
              <span className="a3-arrow" aria-hidden>
                →
              </span>
              <div className="a3-accept">
                <span className="a3-accept-word">受理</span>
                <span className="a3-accept-note">管理方</span>
              </div>
            </div>

            <p className="a3-exact">
              企业或者用户，通过标识注册管理机构、标识注册服务机构来办理
            </p>
            <p className="a3-sub">由负责登记和维护标识的管理方受理</p>
          </div>
        </div>

        <div className={`a3-row a3-key${linked ? " is-on" : ""}`}>
          <div className="a3-stage">
            <span className="a3-stage-num hero-num">02</span>
            <span className="a3-stage-label">作用</span>
            <span className="a3-stage-dot" aria-hidden />
          </div>

          <div className="a3-band" aria-hidden={!linked}>
            <div className="a3-key-visual">
              <div className="a3-link" aria-hidden>
                <span className="a3-link-ring is-back" />
                <span className="a3-link-ring is-front" />
                <span className="a3-link-check">已进入</span>
              </div>
              <div className="a3-code-plate">
                <FingerprintGlyph />
                <span>编码</span>
              </div>
              <span className="a3-link-caption">可解析的管理链条</span>
            </div>

            <div className="a3-key-text">
              <p className="a3-key-main">
                把已经生成的编码，带进一条可供后续解析使用的管理链条，
              </p>
              <p className="a3-key-sub">为按身份去解析建立前提</p>
            </div>
          </div>
        </div>

        <div className={`a3-row a3-goal${bounded ? " is-on" : ""}`}>
          <div className="a3-stage">
            <span className="a3-stage-num hero-num">03</span>
            <span className="a3-stage-label">位置</span>
            <span className="a3-stage-dot" aria-hidden />
          </div>

          <div className="a3-band" aria-hidden={!bounded}>
            <div className="a3-position">
              <span className="a3-pos-node is-past">编码</span>
              <span className="a3-pos-link" aria-hidden />
              <span className="a3-pos-node is-current">注册</span>
              <span className="a3-pos-link" aria-hidden />
              <span className="a3-pos-node is-upcoming">请求</span>
            </div>

            <div className="a3-goal-text">
              <p className="a3-goal-main">注册排在编码之后、请求之前</p>
              <p className="a3-goal-sub">
                <span className="a3-good">注册为后续解析提供前提</span>
                <span className="a3-warn">；不代表每次查询都能得到可用结果</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
