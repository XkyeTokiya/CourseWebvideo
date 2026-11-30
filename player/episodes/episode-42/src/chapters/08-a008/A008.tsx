import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const states = ["conditions-stacked", "cause-identified"] as const;

const CONDITIONS = ["对象分散", "数据主动回传", "部分动作远程"] as const;

function SpreadGlyph() {
  return (
    <svg className="ts-glyph" viewBox="0 0 132 88" aria-hidden>
      <rect x="4" y="48" width="30" height="24" className="ts-struct" />
      <rect x="52" y="8" width="30" height="24" className="ts-struct" />
      <rect x="98" y="54" width="30" height="24" className="ts-struct" />
      <line x1="34" y1="58" x2="52" y2="32" className="ts-dash" />
      <line x1="82" y1="32" x2="98" y2="54" className="ts-dash" />
    </svg>
  );
}

function ReturnGlyph() {
  return (
    <svg className="ts-glyph" viewBox="0 0 132 88" aria-hidden>
      <rect x="6" y="62" width="44" height="22" className="ts-struct" />
      <rect x="96" y="10" width="30" height="22" className="ts-struct" />
      <path d="M28 62 V36" className="ts-accent-stroke" />
      <path d="M18 46 L28 30 L38 46" className="ts-accent-stroke" />
      <path d="M40 34 C62 20 78 16 96 20" className="ts-dash" />
    </svg>
  );
}

function RemoteGlyph() {
  return (
    <svg className="ts-glyph" viewBox="0 0 132 88" aria-hidden>
      <rect x="50" y="34" width="32" height="22" className="ts-struct" />
      <rect x="4" y="6" width="26" height="18" className="ts-struct" />
      <rect x="104" y="6" width="26" height="18" className="ts-struct" />
      <rect x="53" y="66" width="26" height="16" className="ts-struct" />
      <path d="M50 42 C36 36 30 28 30 24" className="ts-dash" />
      <path d="M82 42 C96 36 104 28 104 24" className="ts-dash" />
      <path d="M66 56 V66" className="ts-dash" />
    </svg>
  );
}

export default function A008({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const caused = state === "cause-identified";

  return (
    <div className="ts-scene scene-pad">
      <header className="ts-head">
        <h1 className="ts-title">共同逻辑：三个条件</h1>
        <span className="ts-head-note">热力 · 燃气</span>
      </header>

      <div className="ts-main">
        <div className="ts-band">
          <article className="ts-card card">
            <div className="ts-card-head">
              <span className="ts-num hero-num">01</span>
              <span className="ts-label">对象</span>
            </div>
            <p className="ts-text">分散在各处的表计或阀门</p>
            <SpreadGlyph />
          </article>

          <div className="ts-arrow" aria-hidden>
            <svg viewBox="0 0 44 16">
              <path d="M0 8 H30" pathLength={1} className="ts-arrow-line" />
              <path d="M28 1 L42 8 L28 15 Z" className="ts-arrow-head" />
            </svg>
          </div>

          <article className="ts-card card">
            <div className="ts-card-head">
              <span className="ts-num hero-num">02</span>
              <span className="ts-label">数据</span>
            </div>
            <p className="ts-text">需要主动回传</p>
            <ReturnGlyph />
          </article>

          <div className="ts-arrow" aria-hidden>
            <svg viewBox="0 0 44 16">
              <path d="M0 8 H30" pathLength={1} className="ts-arrow-line" />
              <path d="M28 1 L42 8 L28 15 Z" className="ts-arrow-head" />
            </svg>
          </div>

          <article className="ts-card card">
            <div className="ts-card-head">
              <span className="ts-num hero-num">03</span>
              <span className="ts-label">动作</span>
            </div>
            <p className="ts-text">
              一部分涉及远程
              <br />
              调节、检定、监管
            </p>
            <RemoteGlyph />
          </article>
        </div>

        <div className="ts-strip">
          <span className="ts-strip-label">叠加</span>
          <ul className="ts-conditions">
            {CONDITIONS.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        <svg className="ts-drop" viewBox="0 0 14 40" aria-hidden>
          <path d="M7 0 V26" className="ts-drop-line" />
          <path d="M1 24 L7 35 L13 24 Z" className="ts-drop-head" />
        </svg>

        <div className={`ts-result${caused ? " card is-on" : ""}`}>
          <span className="ts-ghost" aria-hidden>
            ?
          </span>
          <div className="ts-answer">
            <div className="ts-col">
              <span className="ts-result-label">原因不是</span>
              <div className="ts-not-row">
                <span className="ts-tag">热力</span>
                <span className="ts-tag">燃气</span>
                <span className="ts-tag-note">行业标签</span>
              </div>
            </div>
            <div className="ts-col">
              <span className="ts-result-label">原因在于</span>
              <p className="ts-why-line">
                现场对象<em>需要持续在线</em>
              </p>
              <p className="ts-why-line">
                身份<em>还需要可管理</em>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
