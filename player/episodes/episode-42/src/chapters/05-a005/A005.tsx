import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

const states = ["branch-judgment-formed", "carrier-premise-added"] as const;

function ForkDiagram() {
  return (
    <svg className="jd-fork-svg" viewBox="0 0 1700 190" aria-hidden>
      <text className="jd-svg-label" x="52" y="104">三件事</text>
      <g className="jd-tags-svg">
        {[
          { y: 22, n: "01" },
          { y: 75, n: "02" },
          { y: 128, n: "03" },
        ].map((tag) => (
          <g key={tag.n}>
            <rect x="166" y={tag.y} width="76" height="40" rx="3" />
            <text x="204" y={tag.y + 27} textAnchor="middle">{tag.n}</text>
          </g>
        ))}
      </g>
      <g className="jd-flow">
        <path d="M242 42 H300" pathLength={1} className="jd-flow-line" />
        <path d="M242 95 H300" pathLength={1} className="jd-flow-line" />
        <path d="M242 148 H300" pathLength={1} className="jd-flow-line" />
        <path d="M300 42 V148" pathLength={1} className="jd-flow-line" />
        <path d="M300 95 H800" pathLength={1} className="jd-flow-line" />
        <circle cx="812" cy="95" r="10" className="jd-junction" />
        <path d="M820 105 L415 186" pathLength={1} className="jd-flow-line" />
        <path d="M820 105 L1285 186" pathLength={1} className="jd-flow-line" />
        <path d="M404 166 L415 190 L426 166 Z" className="jd-flow-head" />
        <path d="M1274 166 L1285 190 L1296 166 Z" className="jd-flow-head" />
      </g>
    </svg>
  );
}

function RangeGlyph() {
  return (
    <svg className="jd-card-svg" viewBox="0 0 150 120" aria-hidden>
      <rect x="12" y="54" width="34" height="26" rx="3" className="jd-soft-fill" />
      <path d="M60 67 A22 22 0 0 1 60 67" className="jd-accent-stroke" />
      <path d="M64 52 A32 32 0 0 1 64 82" className="jd-accent-stroke" />
      <path d="M82 40 A46 46 0 0 1 82 94" className="jd-accent-stroke" />
      <path d="M100 28 A60 60 0 0 1 100 106" className="jd-accent-stroke" />
    </svg>
  );
}

function LinkGlyph() {
  return (
    <svg className="jd-card-svg" viewBox="0 0 150 120" aria-hidden>
      <rect x="14" y="38" width="46" height="44" rx="4" className="jd-struct" />
      <line x1="24" y1="52" x2="50" y2="52" className="jd-soft" />
      <line x1="24" y1="64" x2="44" y2="64" className="jd-soft" />
      <path d="M74 60 H104" className="jd-accent-stroke" />
      <path d="M104 60 C128 60 138 44 138 28" pathLength={1} className="jd-accent-stroke" />
      <path d="M132 32 A10 10 0 0 1 144 44" className="jd-accent-stroke" />
      <path d="M126 22 A20 20 0 0 1 148 52" className="jd-accent-stroke" />
    </svg>
  );
}

function TagGlyph() {
  return (
    <svg className="jd-premise-svg" viewBox="0 0 64 64" aria-hidden>
      <path d="M10 12 H38 L52 26 V52 H10 Z" className="jd-struct" />
      <circle cx="24" cy="26" r="4" className="jd-accent-fill" />
      <line x1="20" y1="40" x2="42" y2="40" className="jd-soft" />
    </svg>
  );
}

function ShieldGlyph() {
  return (
    <svg className="jd-premise-svg" viewBox="0 0 64 64" aria-hidden>
      <path d="M32 8 L52 16 V32 C52 44 42 52 32 56 C22 52 12 44 12 32 V16 Z" className="jd-struct" />
      <path d="M24 32 L30 38 L41 25" className="jd-accent-stroke" />
    </svg>
  );
}

export default function A005({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const premise = state === "carrier-premise-added";

  return (
    <div className="jd-scene scene-pad">
      <header className="jd-head">
        <h1 className="jd-title">三件事放在一起判断</h1>
        <div className="jd-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className={`jd-main${premise ? " is-on" : ""}`}>
        <div className="jd-top">
          <ForkDiagram />
        </div>

        <div className="jd-cards">
          <article className="jd-card jd-card-passive">
            <div className="jd-card-text">
              <span className="jd-kicker">只是近距离读取</span>
              <p className="jd-line">
                被动载体<em>也可能够用</em>
              </p>
            </div>
            <RangeGlyph />
          </article>

          <article className="jd-card jd-card-active">
            <div className="jd-card-text">
              <span className="jd-kicker">需要主动通信</span>
              <p className="jd-line">
                结合设备、数据与管理需求<em>选择方案</em>
              </p>
              <div className="jd-require-tags">
                <span>设备</span>
                <span>数据</span>
                <span>管理</span>
              </div>
            </div>
            <LinkGlyph />
          </article>
        </div>

        <div className="jd-premise">
          <div className="jd-premise-inner">
            <span className="jd-premise-label">主动标识还能承载</span>
            <div className="jd-premise-item">
              <TagGlyph />
              <span>工业互联网标识编码</span>
            </div>
            <div className="jd-premise-item">
              <ShieldGlyph />
              <span>必要的安全材料</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
