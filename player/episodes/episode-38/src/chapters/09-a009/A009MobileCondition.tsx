import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A009MobileCondition.css";

const states = ["classification-stated", "examples-read", "condition-judgment"] as const;

const NETWORKS = {
  cellular: "蜂窝网络",
  wired: "有线",
  short: "近距离无线",
} as const;

function CellGlyph() {
  return (
    <svg viewBox="0 0 44 44" className="mc-net-glyph" aria-hidden>
      <line x1="22" y1="38" x2="22" y2="24" className="mc-net-mast" />
      <path d="M22 22 a6 6 0 0 1 0 12" className="mc-net-wave" />
      <path d="M22 16 a12 12 0 0 1 0 24" className="mc-net-wave" />
      <path d="M22 10 a18 18 0 0 1 0 36" className="mc-net-wave" />
    </svg>
  );
}

function WiredGlyph() {
  return (
    <svg viewBox="0 0 44 44" className="mc-net-glyph" aria-hidden>
      <rect x="6" y="16" width="16" height="12" rx="2" className="mc-net-plug" />
      <line x1="22" y1="22" x2="38" y2="22" className="mc-net-cable" />
      <line x1="14" y1="16" x2="14" y2="10" className="mc-net-cable" />
      <line x1="20" y1="16" x2="20" y2="10" className="mc-net-cable" />
    </svg>
  );
}

function ShortGlyph() {
  return (
    <svg viewBox="0 0 44 44" className="mc-net-glyph" aria-hidden>
      <circle cx="22" cy="30" r="4" className="mc-net-dot" />
      <path d="M14 24 a12 12 0 0 1 16 0" className="mc-net-wave" />
      <path d="M8 18 a20 20 0 0 1 28 0" className="mc-net-wave" />
    </svg>
  );
}

export default function A009MobileCondition({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const examplesOn = active >= 1;
  const judgmentOn = active >= 2;

  return (
    <section className="mc-scene scene-pad" data-state={state} aria-label="A009 移动与固定的连接条件">
      <header className="mc-head">
        <h1 className="mc-title">移动还是固定，不等于联网方式</h1>
      </header>

      <div className="mc-main">
        <figure className="mc-media">
          <div className="mc-photo">
            <img src={m004} alt="移动工程设备与固定监控设备的现场对照图占位，正式图待提供" />
            <span className="mc-photo-tag">占位图 · 正式图待提供</span>
            <span className="mc-photo-label mc-photo-label-mobile">移动工程设备</span>
            <span className="mc-photo-label mc-photo-label-fixed">固定监控设备</span>
          </div>
          <figcaption className="mc-cap">
            <span>现场对照 · 两类使用位置</span>
            <span className="mc-cap-note">图仅作观察</span>
          </figcaption>
        </figure>

        <div className="mc-rail">
          <article className={`mc-block mc-class${active === 0 ? " is-current" : ""}${active >= 1 ? " is-weak" : ""}`}>
            <span className="mc-idx hero-num">01</span>
            <div className="mc-block-body">
              <p className="mc-kicker">按使用位置分类</p>
              <div className="mc-class-row">
                <span className="mc-class-chip">移动</span>
                <span className="mc-class-chip">固定</span>
              </div>
            </div>
          </article>

          <article
            className={`mc-block mc-examples${examplesOn ? " is-on" : ""}${active === 1 ? " is-current" : ""}${judgmentOn ? " is-weak" : ""}`}
          >
            <span className="mc-idx hero-num">02</span>
            <div className="mc-block-body" aria-hidden={!examplesOn}>
              <p className="mc-kicker">两类例示</p>
              <div className="mc-example-grid">
                <div className="mc-example">
                  <div className="mc-example-head">
                    <span className="mc-example-name">移动工程设备</span>
                    <CellGlyph />
                  </div>
                  <span className="mc-example-net">可通过蜂窝网络通信</span>
                </div>
                <div className="mc-example">
                  <div className="mc-example-head">
                    <span className="mc-example-name">固定监控设备</span>
                    <span className="mc-net-icons">
                      <CellGlyph />
                      <WiredGlyph />
                      <ShortGlyph />
                    </span>
                  </div>
                  <span className="mc-example-net">蜂窝网络，或有线、近距离无线等方式</span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>

      <div className={`mc-judgment${judgmentOn ? " is-on" : ""}`} aria-hidden={!judgmentOn}>
        <span className="mc-judgment-rule" aria-hidden />
        <div className="mc-judgment-copy">
          <p className="mc-exact">能否使用某种网络，取决于终端的通信能力和现场条件</p>
          <p className="mc-exact-2">不能仅凭它是否移动来判断</p>
        </div>
        <span className="mc-judgment-mark" aria-hidden>≠</span>
      </div>
    </section>
  );
}
