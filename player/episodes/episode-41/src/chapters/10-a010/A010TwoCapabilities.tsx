import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A010TwoCapabilities.css";

const ACCENT_STEP = 4;

export default function A010TwoCapabilities({ step }: ChapterStepProps) {
  if (step === ACCENT_STEP) {
    return (
      <div className="tc-accent">
        <p className="tc-accent-kicker">以后再看任何一条安全链路，都可以先问自己一句</p>
        <p className="tc-accent-question">
          这件事管的到底是<span className="tc-accent-id">身份</span>，还是
          <span className="tc-accent-content">内容</span>？
        </p>
        <div className="tc-accent-rule" aria-hidden />
      </div>
    );
  }

  const phase = Math.min(step, 3);

  return (
    <div className={`tc-scene scene-pad tc-phase-${phase}`}>
      <header className="tc-head">
        <div className="tc-head-main">
          <p className="tc-kicker">A010 · 收束</p>
          <h1 className="tc-title">两类能力落位</h1>
        </div>
        <div className="tc-head-side">
          <p className="tc-head-tag">身份与内容 · 两条线</p>
          <p className="tc-head-note">各自落位，互相配合</p>
        </div>
      </header>

      <div className="tc-body">
        <figure className="tc-media card">
          <img
            className="tc-media-img"
            src={m004}
            alt="回扣开场工业现场的图占位，原始现场图待提供"
          />
          <figcaption className="tc-media-caption">
            <span className="tc-media-badge">占位图 · 原图待提供</span>
            <span className="tc-media-note">回扣开场工业现场</span>
          </figcaption>
        </figure>

        <section className="tc-rail">
          <article className="tc-rail-item card">
            <div className="tc-rail-head">
              <span className="tc-rail-idx hero-num">01</span>
              <span className="tc-rail-label">两件事</span>
            </div>
            <div className="tc-pairs">
              <span>确认通信的是谁</span>
              <span>护住传输的内容</span>
            </div>
          </article>

          <article className="tc-rail-item tc-rail-item--roles card" aria-hidden={phase < 1}>
            <div className="tc-rail-head">
              <span className="tc-rail-idx hero-num">02</span>
              <span className="tc-rail-label">两类能力接住</span>
            </div>
            <div className="tc-role-row">
              <span className="tc-role-id">SM1</span>
              <span className="tc-role-text">保护数据的机密性</span>
            </div>
            <div className="tc-role-row">
              <span className="tc-role-id">SM2</span>
              <span className="tc-role-text">数字签名 / 身份鉴别 / 密钥交换</span>
            </div>
            <p className="tc-rail-note" aria-hidden={phase < 2}>
              发现篡改：需要相应的完整性认证机制，具体配合取决于方案
            </p>
          </article>

          <article className="tc-rail-item tc-rail-item--law card" aria-hidden={phase < 3}>
            <div className="tc-rail-head">
              <span className="tc-rail-idx hero-num">03</span>
              <span className="tc-rail-label">共同规律</span>
            </div>
            <p className="tc-law">安全不是靠一个算法包办，而是不同密码能力各自落位、互相配合</p>
          </article>
        </section>
      </div>
    </div>
  );
}
