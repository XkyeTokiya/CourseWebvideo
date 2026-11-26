import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003SharedBoundary.css";

const CELLS = [
  {
    id: "passive",
    no: "01",
    title: "被动载体",
    note: "两类码都要靠识读设备读取",
  },
  {
    id: "capacity",
    no: "02",
    title: "容量有限",
    note: "存储容量都有限",
  },
  {
    id: "scan",
    no: "03",
    title: "逐件扫描",
    note: "常见做法是一件一件对准读取",
  },
  {
    id: "count",
    no: "04",
    title: "数量看设备",
    note: "一次能读几个码，取决于设备与配置",
  },
  {
    id: "secrecy",
    no: "05",
    title: "码面不提供保密",
    note: "通常没有保密机制",
  },
  {
    id: "cost",
    no: "06",
    title: "标签成本较低",
    note: "低成本是它常见的优势",
  },
] as const;

function PassiveIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a3-icon" aria-hidden>
      <rect x="10" y="20" width="34" height="24" rx="3" strokeDasharray="5 4" />
      <path d="M18 28h18M18 34h12" />
      <path d="M48 26c5 4 5 8 0 12M54 22c8 6 8 14 0 20" />
    </svg>
  );
}

function CapacityIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a3-icon" aria-hidden>
      <rect x="12" y="18" width="34" height="30" rx="3" />
      <path d="M20 40h18M20 32h18M20 24h10" />
      <path d="M50 22v22M46 26l4-4 4 4" />
    </svg>
  );
}

function ScanIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a3-icon" aria-hidden>
      <rect x="8" y="18" width="26" height="28" rx="3" />
      <path d="M14 26h14M14 34h10" />
      <path d="M40 32h16M52 26l6 6-6 6" />
      <path d="M38 24l8 16M46 24l-8 16" opacity="0.55" />
    </svg>
  );
}

function CountIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a3-icon" aria-hidden>
      <rect x="10" y="22" width="24" height="18" rx="2" />
      <rect x="20" y="30" width="24" height="18" rx="2" />
      <rect x="30" y="14" width="24" height="18" rx="2" />
      <path d="M16 28h10M26 36h10" />
    </svg>
  );
}

function SecrecyIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a3-icon" aria-hidden>
      <path d="M20 30v-6a12 12 0 0 1 24 0v6" />
      <rect x="16" y="30" width="32" height="22" rx="3" />
      <path d="M32 38v7" />
      <path d="M12 12l40 40" className="a3-icon-slash" />
    </svg>
  );
}

function CostIcon() {
  return (
    <svg viewBox="0 0 64 64" className="a3-icon" aria-hidden>
      <path d="M10 18h26l18 18-22 22L10 40z" />
      <circle cx="23" cy="30" r="3" />
      <path d="M30 44l8-8" />
    </svg>
  );
}

const ICONS = {
  passive: PassiveIcon,
  capacity: CapacityIcon,
  scan: ScanIcon,
  count: CountIcon,
  secrecy: SecrecyIcon,
  cost: CostIcon,
} as const;

export default function A003SharedBoundary(_props: ChapterStepProps) {
  return (
    <div className="a3-scene scene-pad">
      <header className="a3-head">
        <div>
          <p className="a3-kicker">共同边界 · 先看共同点</p>
          <h1 className="a3-title">
            两类码共享<em>同一条边界</em>
          </h1>
        </div>
        <div className="a3-count card">
          <span className="a3-count-num hero-num">06</span>
          <span className="a3-count-label">项共同边界</span>
        </div>
      </header>

      <section className="a3-board">
        <div className="a3-board-head">
          <span className="a3-board-label">同一条边界</span>
          <span className="a3-board-en">SHARED BOUNDARY</span>
          <span className="a3-board-note">先看清共同点，再分开看</span>
        </div>

        <div className="a3-grid">
          {CELLS.map((cell, i) => {
            const Icon = ICONS[cell.id];
            return (
              <article
                key={cell.id}
                className={`a3-cell card a3-cell--${cell.id}`}
                style={{ "--a3-i": String(i) } as CSSProperties}
              >
                <div className="a3-cell-top">
                  <span className="a3-cell-no hero-num">{cell.no}</span>
                  <span className="a3-cell-icon">
                    <Icon />
                  </span>
                </div>
                <h2 className="a3-cell-title">{cell.title}</h2>
                <p className="a3-cell-note">{cell.note}</p>
              </article>
            );
          })}
        </div>

        <div className="a3-board-foot">
          <span className="a3-foot-rule" />
          <span>被动读取落到设备条件；其余四项同属一条边界</span>
          <span className="a3-foot-rule" />
        </div>
      </section>
    </div>
  );
}
