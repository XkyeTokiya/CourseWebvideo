import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006StorageBoundary.css";

const states = [
  "storage-conditional",
  "protection-boundary",
  "dual-role-positioned",
  "identity-anchor-follows",
] as const;

function LockGlyph() {
  return (
    <svg viewBox="0 0 48 56" className="sp-lock" aria-hidden>
      <rect x="6" y="24" width="36" height="28" rx="4" className="sp-lock-body" />
      <path d="M15 24 v-6 a9 9 0 0 1 18 0 v6" className="sp-lock-shackle" />
      <circle cx="24" cy="37" r="3.5" className="sp-lock-keyhole" />
      <line x1="24" y1="40" x2="24" y2="46" className="sp-lock-keyhole" />
    </svg>
  );
}

export default function A006StorageBoundary({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const keyOn = active >= 1;
  const goalOn = active >= 2;
  const anchorOn = active >= 3;

  return (
    <section className="sp-scene scene-pad" data-state={state} aria-label="A006 承载位置与边界">
      <header className="sp-head">
        <h1 className="sp-title">工业标识应用和密钥放在哪里</h1>
      </header>

      <div className="sp-main">
        <article className="sp-condition">
          <span className="sp-idx hero-num">01</span>
          <div className="sp-condition-copy">
            <p className="sp-kicker">存放条件</p>
            <p className="sp-condition-line">放在哪里，要看具体方案</p>
          </div>
          <div className="sp-options">
            <span>模组内受保护的区域</span>
            <span>UICC 等安全元件</span>
          </div>
        </article>

        <article className={`sp-key${keyOn ? " is-on" : ""}${goalOn ? " is-weak" : ""}`}>
          <span className="sp-idx hero-num">02</span>
          <div className="sp-key-copy" aria-hidden={!keyOn}>
            <p className="sp-kicker">应用与保护边界</p>
            <p className="sp-key-line">Applet：运行在相应载体上的应用程序</p>
            <p className="sp-key-sub">密钥需要由相应的安全机制保护</p>
          </div>
          <div className="sp-boundary" aria-hidden={!keyOn}>
            <div className="sp-zone">
              <span>模组内受保护区域</span>
              <span>UICC 等安全元件</span>
            </div>
            <span className="sp-boundary-arrow" aria-hidden>→</span>
            <div className="sp-mcu">
              <span className="sp-mcu-name">MCU</span>
              <span className="sp-mcu-verdict">不能笼统归到这里</span>
            </div>
          </div>
        </article>

        <article className={`sp-goal${goalOn ? " is-on" : ""}`}>
          <span className="sp-idx hero-num">03</span>
          <div className="sp-goal-copy" aria-hidden={!goalOn}>
            <p className="sp-kicker">放好之后</p>
            <p className="sp-goal-line">一边替设备接入外部网络，一边把工业ID安放在与设备紧密相连的功能单元里</p>
            <p className={`sp-anchor-line${anchorOn ? " is-on" : ""}`}>
              工业ID成为设备通信过程中的身份锚点，设备走到哪儿，身份就跟到哪儿
            </p>
          </div>
          <div className="sp-goal-diagram" aria-hidden={!goalOn}>
            <div className="sp-module">通信模组</div>
            <span className="sp-goal-arrow">→</span>
            <div className="sp-net">外部网络</div>
            <div className={`sp-anchor-tag${anchorOn ? " is-on" : ""}`}>
              <span className="sp-anchor-dot" aria-hidden />
              工业ID
            </div>
            <span className="sp-anchor-tether" aria-hidden />
          </div>
        </article>

        <div className={`sp-takeaway${keyOn ? " is-on" : ""}`} aria-hidden={!keyOn}>
          <LockGlyph />
          <p className="sp-takeaway-text">
            密钥需要由相应的安全机制保护，不能笼统地认为都存放在模组的 MCU 上
          </p>
        </div>
      </div>
    </section>
  );
}
