import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005Sm2Collaboration.css";

const states = [
  "sm2-asymmetric-positioned",
  "identity-links-listed",
  "conditions-bounded",
] as const;

function IdentityGlyph() {
  return (
    <svg viewBox="0 0 160 96" className="sp-glyph" aria-hidden>
      <rect x="18" y="14" width="124" height="68" rx="8" className="sp-glyph-frame" />
      <circle cx="58" cy="42" r="12" className="sp-glyph-ink" />
      <path d="M40 66 q18 -16 36 0" className="sp-glyph-ink" fill="none" />
      <path d="M92 46 l10 10 18 -20" className="sp-glyph-check" fill="none" />
    </svg>
  );
}

function SignatureGlyph() {
  return (
    <svg viewBox="0 0 160 96" className="sp-glyph" aria-hidden>
      <rect x="34" y="10" width="92" height="76" rx="6" className="sp-glyph-frame" />
      <line x1="50" y1="32" x2="110" y2="32" className="sp-glyph-line" />
      <line x1="50" y1="46" x2="96" y2="46" className="sp-glyph-line" />
      <path d="M52 68 q14 -12 26 0 q12 10 26 -2" className="sp-glyph-sign" fill="none" />
    </svg>
  );
}

function ExchangeGlyph() {
  return (
    <svg viewBox="0 0 160 96" className="sp-glyph" aria-hidden>
      <rect x="12" y="30" width="42" height="36" rx="6" className="sp-glyph-frame" />
      <rect x="106" y="30" width="42" height="36" rx="6" className="sp-glyph-frame" />
      <path d="M60 40 h36" className="sp-glyph-arrow" />
      <path d="M90 34 l8 6 -8 6" className="sp-glyph-arrow" fill="none" />
      <path d="M100 58 h-36" className="sp-glyph-arrow is-return" />
      <path d="M70 52 l-8 6 8 6" className="sp-glyph-arrow is-return" fill="none" />
    </svg>
  );
}

const LINKS = [
  { index: "01", name: "身份鉴别", glyph: IdentityGlyph, conditioned: false },
  { index: "02", name: "数字签名", glyph: SignatureGlyph, conditioned: true },
  { index: "03", name: "密钥交换", glyph: ExchangeGlyph, conditioned: true },
] as const;

export default function A005Sm2Collaboration({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const conditionsOn = phase >= 1;
  const bounded = phase >= 2;

  return (
    <div className={`sp-scene scene-pad sp-phase-${phase}`}>
      <header className="sp-head">
        <div className="sp-head-main">
          <p className="sp-kicker">A005 · 非对称密码</p>
          <h1 className="sp-title">SM2 的协作位置</h1>
        </div>
        <div className="sp-head-side">
          <p className="sp-head-tag">定义 → 协作环节 → 使用条件</p>
          <p className="sp-head-note">非对称密码 · 身份与会话</p>
        </div>
      </header>

      <div className="sp-body">
        <section className="sp-def card">
          <div className="sp-def-head">
            <span className="sp-def-id hero-num">SM2</span>
            <span className="sp-def-tag">定义卡</span>
          </div>
          <p className="sp-def-text">SM2 是 ECC 椭圆曲线公钥密码算法，属于非对称密码</p>
          <div className="sp-def-tags">
            <span>ECC</span>
            <span>公钥密码</span>
            <span>非对称密码</span>
          </div>
          <p className={`sp-scope${bounded ? " is-on" : ""}`} aria-hidden={!bounded}>
            算法内部怎么算，不在本链路讨论
          </p>
        </section>

        <section className="sp-links">
          <div className="sp-links-head">
            <span className="sp-links-kicker">协作环节</span>
            <span className="sp-links-note">可用环节，不是固定协议流程</span>
          </div>
          <div className="sp-link-row">
            {LINKS.map((link) => {
              const Glyph = link.glyph;
              return (
                <article
                  key={link.index}
                  className={`sp-link card${link.conditioned && conditionsOn ? " is-conditioned" : ""}`}
                >
                  <span className="sp-link-idx hero-num">{link.index}</span>
                  <div className="sp-link-glyph">
                    <Glyph />
                  </div>
                  <span className="sp-link-name">{link.name}</span>
                  <span
                    className="sp-link-mark"
                    aria-hidden={!conditionsOn || !link.conditioned}
                  >
                    有使用条件
                  </span>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <footer className={`sp-takeaway${conditionsOn ? " is-on" : ""}`} aria-hidden={!conditionsOn}>
        <div className="sp-takeaway-head">
          <span className="sp-takeaway-kicker">使用条件</span>
          <span className="sp-takeaway-note">先看条件，再看能力</span>
        </div>
        <div className="sp-takeaway-row">
          <div className="sp-cond">
            <span className="sp-cond-tag">数字签名</span>
            <p>可信公钥等条件得到保证时，可帮助确认来源、发现改动</p>
          </div>
          <div className="sp-cond">
            <span className="sp-cond-tag">密钥交换</span>
            <p>是否使用 SM2，要看具体方案</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
