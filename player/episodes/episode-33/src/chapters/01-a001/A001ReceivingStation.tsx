import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001ReceivingStation.css";

const states = [
  "scene-anchored",
  "candidates-placed",
  "constraint-question",
  "three-axes",
] as const;

const CANDIDATES = [
  {
    id: "linear",
    tag: "候选 A",
    name: "一维条形码",
    en: "Bar Code",
    note: "沿一个方向记录信息",
  },
  {
    id: "plane",
    tag: "候选 B",
    name: "二维码",
    en: "QR Code",
    note: "在二维平面分布信息",
  },
] as const;

const AXES = [
  { id: "capacity", index: "01", name: "容量", question: "能装多少？" },
  { id: "action", index: "02", name: "识读动作", question: "怎么读？" },
  { id: "task", index: "03", name: "现场任务", question: "现场要它干什么？" },
] as const;

/* Abstract direction / plane diagrams — not scannable code imagery. */
const LINEAR_BARS: Array<[number, number, number]> = [
  [28, 5, 42],
  [42, 9, 54],
  [59, 4, 48],
  [71, 8, 58],
  [87, 12, 46],
  [107, 5, 56],
  [120, 9, 50],
  [137, 4, 58],
  [149, 8, 44],
  [165, 5, 54],
  [178, 11, 48],
];

const PLANE_CELLS: Array<[number, number, number, number]> = [
  [58, 32, 18, 14],
  [84, 32, 10, 10],
  [102, 32, 18, 18],
  [128, 32, 10, 10],
  [146, 32, 18, 14],
  [58, 56, 10, 10],
  [76, 56, 18, 18],
  [102, 56, 10, 10],
  [120, 56, 18, 14],
  [146, 56, 10, 10],
  [58, 80, 18, 14],
  [84, 80, 10, 10],
  [102, 80, 18, 18],
  [128, 80, 10, 10],
  [146, 80, 18, 14],
];

function LinearGlyph() {
  return (
    <svg viewBox="0 0 220 120" className="rs-glyph" aria-hidden>
      <line x1="18" y1="88" x2="198" y2="88" className="rs-glyph-axis" />
      <path d="M190 82 l10 6 -10 6" className="rs-glyph-axis-arrow" />
      {LINEAR_BARS.map(([x, w, h], i) => (
        <rect
          key={x}
          x={x}
          y={88 - h}
          width={w}
          height={h}
          className="rs-glyph-bar"
          style={{ "--rs-i": String(i) } as CSSProperties}
        />
      ))}
      <line x1="18" y1="101" x2="198" y2="101" className="rs-glyph-dim" />
    </svg>
  );
}

function PlaneGlyph() {
  return (
    <svg viewBox="0 0 220 120" className="rs-glyph" aria-hidden>
      <rect x="40" y="14" width="140" height="92" className="rs-glyph-plane" />
      <line x1="40" y1="106" x2="180" y2="14" className="rs-glyph-plane-diag" />
      {PLANE_CELLS.map(([x, y, w, h], i) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          className="rs-glyph-cell"
          style={{ "--rs-i": String(i) } as CSSProperties}
        />
      ))}
    </svg>
  );
}

function DeviceGlyph() {
  return (
    <svg viewBox="0 0 220 120" className="rs-glyph rs-glyph-device" aria-hidden>
      <rect x="18" y="34" width="88" height="34" rx="9" className="rs-glyph-device-body" />
      <path d="M34 68 h18 l8 32 h-24 z" className="rs-glyph-device-body" />
      <rect x="94" y="40" width="14" height="22" className="rs-glyph-device-body" />
      <path d="M120 40 l58 -16 v72 l-58 -16 z" className="rs-glyph-beam" />
      <line x1="132" y1="76" x2="164" y2="76" className="rs-glyph-device-line" />
      <circle cx="150" cy="76" r="3" className="rs-glyph-device-dot" />
    </svg>
  );
}

function CapacityGlyph() {
  return (
    <svg viewBox="0 0 220 120" className="rs-glyph rs-glyph-axis-figure" aria-hidden>
      <line x1="30" y1="98" x2="190" y2="98" className="rs-glyph-axis" />
      <rect x="46" y="62" width="28" height="36" className="rs-glyph-capacity-bar" />
      <rect x="86" y="46" width="28" height="52" className="rs-glyph-capacity-bar" />
      <rect x="126" y="28" width="28" height="70" className="rs-glyph-capacity-bar" />
      <line x1="46" y1="108" x2="154" y2="108" className="rs-glyph-dim" />
    </svg>
  );
}

function ActionGlyph() {
  return (
    <svg viewBox="0 0 220 120" className="rs-glyph rs-glyph-axis-figure" aria-hidden>
      <rect x="42" y="22" width="112" height="76" className="rs-glyph-plane" />
      <line x1="42" y1="22" x2="154" y2="98" className="rs-glyph-plane-diag" />
      <line x1="24" y1="60" x2="172" y2="60" className="rs-glyph-scan" />
      <path d="M164 54 l10 6 -10 6" className="rs-glyph-axis-arrow" />
    </svg>
  );
}

function TaskGlyph() {
  return (
    <svg viewBox="0 0 220 120" className="rs-glyph rs-glyph-axis-figure" aria-hidden>
      <rect x="54" y="18" width="112" height="88" rx="6" className="rs-glyph-plane" />
      <rect x="92" y="10" width="36" height="16" rx="5" className="rs-glyph-device-body" />
      {[40, 62, 84].map((y, i) => (
        <g key={y}>
          <rect x="72" y={y} width="14" height="14" className="rs-glyph-check-box" />
          <path
            d={`M75 ${y + 7} l4 4 7 -8`}
            className="rs-glyph-check"
            style={{ "--rs-i": String(i) } as CSSProperties}
          />
          <line x1="96" y1={y + 7} x2="146" y2={y + 7} className="rs-glyph-task-line" />
        </g>
      ))}
    </svg>
  );
}

const AXIS_GLYPHS = {
  capacity: CapacityGlyph,
  action: ActionGlyph,
  task: TaskGlyph,
} as const;

export default function A001ReceivingStation({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));
  const candidatesPlaced = phase >= 1;
  const constraintOn = phase >= 2;
  const axesOn = phase >= 3;

  return (
    <div className={`rs-scene scene-pad rs-phase-${phase}`}>
      <header className={`rs-head${constraintOn ? " is-question" : ""}`}>
        <div className="rs-head-main">
          <p className="rs-kicker">收货工位 · 标识方式选择</p>
          <h1 className="rs-title">
            同一件货，<em>选一维码还是二维码？</em>
          </h1>
        </div>
        <div className="rs-count card">
          <span className="rs-count-num hero-num">×1</span>
          <span className="rs-count-label">可用标签位</span>
        </div>
      </header>

      <div className="rs-body">
        <figure className="rs-media card">
          <img
            className="rs-media-img"
            src={m001}
            alt="收货台上放着一件贴有空白标签的纸箱与扫码枪"
          />
          <figcaption className="rs-media-caption">
            <span className="rs-media-badge">M001 · 现场图</span>
            <span className="rs-media-note">收货工位 · 同一件货</span>
          </figcaption>
        </figure>

        <section className={`rs-slot-zone${constraintOn ? " is-secondary" : ""}`}>
          <div className={`rs-slot${candidatesPlaced ? " is-filled" : ""}`}>
            <div className="rs-slot-head">
              <span className="rs-slot-label">唯一可用标签位</span>
              <span className="rs-slot-rule" />
              <span className="rs-slot-state">
                {candidatesPlaced ? "两种都能贴" : "空位待选"}
              </span>
            </div>

            <div className="rs-slot-body">
              <div className={`rs-empty${candidatesPlaced ? " is-off" : ""}`}>
                <span className="rs-empty-cross" />
                <p>一个标签位</p>
                <span>候选码面待放入</span>
              </div>

              <div className={`rs-candidates${candidatesPlaced ? " is-on" : ""}`} aria-hidden={!candidatesPlaced}>
                {CANDIDATES.map((candidate, i) => (
                  <article
                    key={candidate.id}
                    className={`rs-candidate card rs-candidate--${candidate.id}`}
                    style={{ "--rs-i": String(i) } as CSSProperties}
                  >
                    <div className="rs-candidate-head">
                      <span className="rs-candidate-tag">{candidate.tag}</span>
                      <span className="rs-candidate-code">{candidate.en}</span>
                    </div>
                    <div className="rs-candidate-glyph">
                      {candidate.id === "linear" ? <LinearGlyph /> : <PlaneGlyph />}
                    </div>
                    <h2 className="rs-candidate-name">{candidate.name}</h2>
                    <p className="rs-candidate-note">{candidate.note}</p>
                  </article>
                ))}
              </div>
            </div>
          <div className={`rs-constraint${constraintOn ? " is-on" : ""}`} aria-hidden={!constraintOn}>
            <div className="rs-constraint-glyph">
              <DeviceGlyph />
            </div>
            <div className="rs-constraint-copy">
              <p className="rs-constraint-kicker">现场条件</p>
              <p className="rs-constraint-title">手里这台识读设备，只支持其中一种码。</p>
            </div>
            <span className="rs-constraint-stamp">只认一种</span>
          </div>

          <div className={`rs-question${constraintOn ? " is-on" : ""}`} aria-hidden={!constraintOn}>
            <span className="rs-question-mark">？</span>
            <p>
              两种都能贴，设备只认一种——那这个码，<em>到底选哪种？</em>
            </p>
          </div>
          </div>

        </section>
      </div>

      <div className={`rs-axes${axesOn ? " is-on" : ""}`} aria-hidden={!axesOn}>
        <p className="rs-axes-label">先把问题拆成三条比较线</p>
        <div className="rs-axes-row">
          {AXES.map((axis, i) => {
            const Glyph = AXIS_GLYPHS[axis.id];
            return (
              <article
                key={axis.id}
                className={`rs-axis card rs-axis--${axis.id}`}
                style={{ "--rs-i": String(i) } as CSSProperties}
              >
                <span className="rs-axis-index hero-num">{axis.index}</span>
                <div className="rs-axis-copy">
                  <h3>{axis.name}</h3>
                  <p>{axis.question}</p>
                </div>
                <div className="rs-axis-glyph">
                  <Glyph />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
