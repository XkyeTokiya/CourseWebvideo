import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004DeploymentBoundary.css";

const states = ["deployment-options-open", "duty-boundary-fixed"] as const;

function PathGlyph() {
  return (
    <svg viewBox="0 0 360 96" className="dp-glyph" aria-hidden>
      <line x1="14" y1="48" x2="346" y2="48" className="dp-glyph-line" />
      <rect x="14" y="26" width="96" height="44" rx="6" className="dp-glyph-node" />
      <rect x="132" y="22" width="96" height="52" rx="6" className="dp-glyph-node is-active" />
      <rect x="250" y="26" width="96" height="44" rx="6" className="dp-glyph-node" />
      <circle cx="180" cy="48" r="7" className="dp-glyph-dot" />
    </svg>
  );
}

function ChipGlyph() {
  return (
    <svg viewBox="0 0 220 132" className="dp-glyph" aria-hidden>
      <rect x="54" y="24" width="112" height="84" rx="10" className="dp-chip-body" />
      <rect x="76" y="44" width="68" height="44" rx="6" className="dp-chip-core" />
      {[0, 1, 2].map((i) => (
        <line key={`l${i}`} x1="34" y1={44 + i * 20} x2="54" y2={44 + i * 20} className="dp-chip-pin" />
      ))}
      {[0, 1, 2].map((i) => (
        <line key={`r${i}`} x1="166" y1={44 + i * 20} x2="186" y2={44 + i * 20} className="dp-chip-pin" />
      ))}
      {[0, 1].map((i) => (
        <line key={`t${i}`} x1={86 + i * 24} y1="24" x2={86 + i * 24} y2="8" className="dp-chip-pin" />
      ))}
      {[0, 1].map((i) => (
        <line key={`b${i}`} x1={86 + i * 24} y1="108" x2={86 + i * 24} y2="124" className="dp-chip-pin" />
      ))}
      <circle cx="110" cy="66" r="8" className="dp-chip-dot" />
    </svg>
  );
}

export default function A004DeploymentBoundary({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const fixed = state === "duty-boundary-fixed";

  return (
    <div className={`dp-scene scene-pad${fixed ? " is-fixed" : ""}`}>
      <header className="dp-head">
        <div className="dp-head-main">
          <p className="dp-kicker">A004 · 部署边界</p>
          <h1 className="dp-title">位置可变，职责不变</h1>
        </div>
        <div className="dp-head-side">
          <p className="dp-head-tag">部署位置 · 两种落点</p>
          <p className="dp-head-note">只认职责，不认位置</p>
        </div>
      </header>

      <div className="dp-condition">
        <article className="dp-pos card">
          <span className="dp-pos-tag">落点 01</span>
          <p className="dp-pos-name">主动载体的数据传输路径上</p>
          <PathGlyph />
          <p className="dp-pos-note">数据往前走时，保护可以落在这段路径上</p>
        </article>

        <div className="dp-token">
          <span className="dp-token-id hero-num">SM1</span>
          <span className="dp-token-note">同一个保护职责</span>
        </div>

        <article className="dp-pos card">
          <span className="dp-pos-tag">落点 02</span>
          <p className="dp-pos-name">具备安全能力的芯片或设备部件</p>
          <div className="dp-chip-wrap">
            <ChipGlyph />
          </div>
          <p className="dp-pos-note">也可以由部件本身来承担</p>
        </article>
      </div>

      <div className="dp-key card" aria-hidden={!fixed}>
        <span className="dp-key-label">职责边界</span>
        <p className="dp-key-text">只认“保护内容”这层职责</p>
        <div className="dp-excluded">
          <span className="dp-excluded-item">
            固定接口调用<b>×</b>
          </span>
          <span className="dp-excluded-item">
            设备配置<b>×</b>
          </span>
        </div>
      </div>

      <footer className="dp-goal" aria-hidden={!fixed}>
        <span className="dp-goal-label">结论</span>
        <p>部署位置是条件，职责边界才是结论</p>
      </footer>
    </div>
  );
}
