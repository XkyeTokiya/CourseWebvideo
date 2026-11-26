import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const states = ["selection-question-posed", "three-dimensions-locked"] as const;

const DIMENSIONS = [
  { id: "01", label: "对象类型" },
  { id: "02", label: "主动连接需求" },
  { id: "03", label: "数据与管理动作" },
] as const;

function ObjectGlyph() {
  return (
    <svg
      className="ls-object-svg"
      viewBox="0 0 300 240"
      role="img"
      aria-label="一个具体工业对象的示意图"
    >
      <g className="ls-g-object">
        <rect x="58" y="30" width="184" height="150" rx="6" pathLength={1} className="ls-struct ls-draw" />
        <line x1="58" y1="76" x2="242" y2="76" className="ls-soft" />
        <rect x="78" y="94" width="86" height="52" rx="2" className="ls-soft-fill" />
        <line x1="78" y1="110" x2="164" y2="110" className="ls-soft" />
        <line x1="78" y1="126" x2="140" y2="126" className="ls-soft" />
        <circle cx="196" cy="120" r="12" className="ls-accent-stroke" />
        <line x1="100" y1="180" x2="100" y2="196" className="ls-struct" />
        <line x1="200" y1="180" x2="200" y2="196" className="ls-struct" />
        <line x1="84" y1="196" x2="116" y2="196" className="ls-struct" />
        <line x1="184" y1="196" x2="216" y2="196" className="ls-struct" />
        <rect x="196" y="44" width="32" height="18" rx="2" className="ls-tag" />
      </g>
      <line x1="40" y1="216" x2="260" y2="216" className="ls-soft" />
    </svg>
  );
}

function ForkGlyph() {
  return (
    <svg className="ls-fork-svg" viewBox="0 0 220 340" aria-hidden>
      <path className="ls-fork-line" d="M6 170 H64" pathLength={1} />
      <path className="ls-fork-line" d="M64 170 C110 170 110 72 176 72" pathLength={1} />
      <path className="ls-fork-line" d="M64 170 C110 170 110 268 176 268" pathLength={1} />
      <path className="ls-fork-head" d="M166 64 L182 72 L166 80 Z" />
      <path className="ls-fork-head" d="M166 260 L182 268 L166 276 Z" />
      <circle className="ls-fork-node" cx="64" cy="170" r="7" />
    </svg>
  );
}

function GateGlyph() {
  return (
    <svg className="ls-gate-svg" viewBox="0 0 200 150" aria-hidden>
      <path className="ls-struct" d="M22 132 V58 Q22 24 56 24 H144 Q178 24 178 58 V132" />
      <line className="ls-soft" x1="10" y1="132" x2="190" y2="132" />
      <path className="ls-accent-stroke ls-draw" d="M76 96 H124" pathLength={1} />
      <path className="ls-accent-fill" d="M116 86 L136 96 L116 106 Z" />
      <line className="ls-dash" x1="100" y1="40" x2="100" y2="76" />
    </svg>
  );
}

function RangeGlyph() {
  return (
    <svg className="ls-range-svg" viewBox="0 0 140 110" aria-hidden>
      <rect className="ls-soft-fill" x="10" y="44" width="42" height="30" rx="3" />
      <path className="ls-accent-stroke" d="M60 59 a18 18 0 0 1 0 0" />
      <path className="ls-accent-stroke" d="M72 47 A26 26 0 0 1 72 71" />
      <path className="ls-accent-stroke" d="M90 37 A38 38 0 0 1 90 81" />
      <path className="ls-accent-stroke" d="M108 27 A50 50 0 0 1 108 91" />
    </svg>
  );
}

export default function A002({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const locked = state === "three-dimensions-locked";

  return (
    <div className="ls-scene scene-pad">
      <header className="ls-head">
        <h1 className="ls-title">先问选型问题，不先数行业</h1>
        <div className="ls-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className={`ls-main${locked ? " is-locked" : ""}`}>
        <section className={`ls-qband card${locked ? " is-weak" : ""}`}>
          <div className="ls-object">
            <ObjectGlyph />
            <p className="ls-object-cap">一个具体的工业对象</p>
          </div>
          <ForkGlyph />
          <div className="ls-questions">
            <article className="ls-q">
              <span className="ls-q-tag">主动标识</span>
              <p className="ls-q-text">什么时候需要主动标识？</p>
            </article>
            <article className="ls-q">
              <span className="ls-q-tag">被动载体</span>
              <p className="ls-q-text">什么时候被动载体就够用了？</p>
            </article>
          </div>
        </section>

        <section className={`ls-dband${locked ? " is-locked" : " is-ghost"}`}>
          <div className="ls-gate">
            <GateGlyph />
            <p className="ls-gate-tag">行业名称</p>
            <p className="ls-gate-cap">只是入口</p>
          </div>
          <div className="ls-dims">
            {DIMENSIONS.map((dim) => (
              <article className="ls-dim" key={dim.id}>
                <span className="ls-dim-idx hero-num">{dim.id}</span>
                <p className="ls-dim-label">{dim.label}</p>
              </article>
            ))}
          </div>
          <aside className="ls-note">
            <RangeGlyph />
            <p className="ls-note-line">只做近距离读取</p>
            <p className="ls-note-line is-strong">被动载体也可能够用</p>
          </aside>
        </section>
      </div>
    </div>
  );
}
