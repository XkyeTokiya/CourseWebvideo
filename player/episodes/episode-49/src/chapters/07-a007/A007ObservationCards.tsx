import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007ObservationCards.css";

const states = ["capability-cards-balanced", "observation-points-named"] as const;
type ObState = (typeof states)[number];

const CARDS = [
  { id: "01", name: "身份认证", role: "解决调用方是谁", kind: "identity" },
  { id: "02", name: "模板与标识操作", role: "组织标识数据", kind: "model" },
  { id: "03", name: "数据权限与文件处理", role: "服务相关管理操作", kind: "manage" },
] as const;

function CardVisual({ kind }: { kind: (typeof CARDS)[number]["kind"] }) {
  if (kind === "identity") {
    return (
      <svg viewBox="0 0 260 180" className="ob-visual-svg" aria-hidden="true">
        <circle cx="124" cy="88" r="62" className="ob-ring" />
        <circle cx="124" cy="70" r="19" className="ob-figure" />
        <path d="M93 118c8-18 20-26 31-26s23 8 31 26" className="ob-figure" />
        <circle cx="188" cy="126" r="20" className="ob-check-disc" />
        <path d="M179 126l6 6 12-13" className="ob-check" />
      </svg>
    );
  }
  if (kind === "model") {
    return (
      <svg viewBox="0 0 260 180" className="ob-visual-svg" aria-hidden="true">
        <rect x="52" y="18" width="112" height="144" rx="4" className="ob-sheet" />
        <line x1="68" y1="46" x2="148" y2="46" className="ob-sheet-line" />
        <line x1="68" y1="68" x2="132" y2="68" className="ob-sheet-dash" />
        <line x1="68" y1="88" x2="140" y2="88" className="ob-sheet-dash" />
        <line x1="68" y1="108" x2="120" y2="108" className="ob-sheet-dash" />
        <path d="M152 126h42l16 15-16 15h-42z" className="ob-tag" />
        <circle cx="164" cy="141" r="4" className="ob-tag-hole" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 180" className="ob-visual-svg" aria-hidden="true">
      <rect x="40" y="82" width="62" height="56" rx="8" className="ob-lock-body" />
      <path d="M55 82V66a16 16 0 0 1 32 0v16" className="ob-lock-shackle" />
      <circle cx="71" cy="108" r="5" className="ob-lock-dot" />
      <path d="M150 34h36l18 18v94h-54z" className="ob-file" />
      <path d="M186 34v18h18" className="ob-file-fold" />
      <line x1="158" y1="78" x2="196" y2="78" className="ob-file-line" />
      <line x1="158" y1="94" x2="196" y2="94" className="ob-file-line" />
      <line x1="158" y1="110" x2="184" y2="110" className="ob-file-line" />
    </svg>
  );
}

export default function A007ObservationCards({ step }: ChapterStepProps) {
  const state: ObState = states[step] ?? states[states.length - 1]!;
  const observing = state === "observation-points-named";

  return (
    <div className={`ob-scene scene-pad${observing ? " is-observing" : ""}`}>
      <header className="ob-head">
        <p className="ob-kicker">从功能上看</p>
        <h1 className="ob-title">几个观察点</h1>
      </header>

      <div className="ob-main">
        <ol className="ob-cards">
          {CARDS.map((card, index) => (
            <li
              className="ob-card card"
              key={card.id}
              style={{ "--ob-i": String(index) } as CSSProperties}
            >
              <span className="ob-idx hero-num">{card.id}</span>
              <p className="ob-name">{card.name}</p>
              <p className="ob-role">{card.role}</p>
              <div className="ob-visual">
                <CardVisual kind={card.kind} />
              </div>
            </li>
          ))}
        </ol>

        <div className="ob-summary" aria-hidden={!observing}>
          <span className="ob-summary-line" aria-hidden="true" />
          <p className="ob-summary-text">理解产品能力的几个观察点</p>
        </div>
      </div>
    </div>
  );
}
