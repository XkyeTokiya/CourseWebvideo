import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A012.css";

const states = ["motion-capability", "write-capacity-capability", "condition-boundary"] as const;

function MotionGlyph() {
  return (
    <svg viewBox="0 0 150 84" className="cb-glyph" aria-hidden>
      <rect x="78" y="18" width="52" height="48" className="cb-glyph-box" />
      <line x1="8" y1="30" x2="62" y2="30" className="cb-glyph-streak" />
      <line x1="18" y1="42" x2="62" y2="42" className="cb-glyph-streak is-strong" />
      <line x1="8" y1="54" x2="62" y2="54" className="cb-glyph-streak" />
    </svg>
  );
}

function ReuseGlyph() {
  return (
    <svg viewBox="0 0 150 84" className="cb-glyph" aria-hidden>
      <path d="M42 42 a33 33 0 1 1 12 26" className="cb-glyph-loop" />
      <path d="M42 20 l14 6 -12 12 z" className="cb-glyph-head" />
      <rect x="66" y="30" width="20" height="24" className="cb-glyph-core" />
    </svg>
  );
}

export default function A012({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const cardTwoOn = phase >= 1;
  const takeawayOn = phase >= 2;

  return (
    <div className={`cb-scene scene-pad cb-phase-${phase}`}>
      <header className="cb-head">
        <h1 className="cb-title">还能做什么，要看条件</h1>
      </header>

      <div className="cb-body">
        <article className="cb-card">
          <div className="cb-card-head">
            <span className="cb-card-tag">方向一 · 运动</span>
            <MotionGlyph />
          </div>
          <p className="cb-card-title">识别高速运动中的对象</p>
          <p className="cb-card-note">一些 RFID 系统可以做到</p>
        </article>

        <article className={`cb-card cb-card--second${cardTwoOn ? " is-on" : ""}`} aria-hidden={!cardTwoOn}>
          <div className="cb-card-head">
            <span className="cb-card-tag">方向二 · 标签能力</span>
            <ReuseGlyph />
          </div>
          <p className="cb-card-title">可写、可重复使用</p>
          <p className="cb-card-note">部分标签支持写入和重复使用；存储容量因标签而异</p>
        </article>
      </div>

      <div className={`cb-takeaway${takeawayOn ? " is-on" : ""}`} aria-hidden={!takeawayOn}>
        <span className="cb-takeaway-tag">条件</span>
        <p className="cb-takeaway-text">这些能力都要结合设备、对象和环境条件判断</p>
        <div className="cb-takeaway-chips" aria-hidden>
          <span>设备</span>
          <span>对象</span>
          <span>环境条件</span>
        </div>
      </div>
    </div>
  );
}
