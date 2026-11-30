import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003ThreeInfoCategories.css";

const states = ["categories-named", "category-questions-filled"] as const;

const CATEGORIES = [
  { id: "01", name: "单位信息", question: "谁在申请", glyph: "unit" },
  { id: "02", name: "法人信息", question: "谁为申请负责", glyph: "seal" },
  { id: "03", name: "联系人信息", question: "申请之后有事能找谁", glyph: "contact" },
] as const;

function UnitGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="tr-glyph" aria-hidden>
      <path className="tr-gs" d="M30 100 V34 H84 V100" pathLength={100} />
      <path className="tr-gs" d="M18 100 H102" pathLength={100} />
      <rect className="tr-gf" x="40" y="46" width="12" height="12" />
      <rect className="tr-gf" x="62" y="46" width="12" height="12" />
      <rect className="tr-gf" x="40" y="66" width="12" height="12" />
      <rect className="tr-gf" x="62" y="66" width="12" height="12" />
      <rect className="tr-gf" x="52" y="82" width="14" height="18" />
    </svg>
  );
}

function SealGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="tr-glyph" aria-hidden>
      <path
        className="tr-gs"
        d="M34 42 h52 a8 8 0 0 1 8 8 v40 a8 8 0 0 1 -8 8 h-52 a8 8 0 0 1 -8 -8 v-40 a8 8 0 0 1 8 -8 z"
        pathLength={100}
      />
      <path
        className="tr-gf"
        d="M60 52 l5 11 12 1 -9 9 2 12 -10 -6 -10 6 2 -12 -9 -9 12 -1 z"
      />
      <path className="tr-gs" d="M40 88 h40" pathLength={100} />
    </svg>
  );
}

function ContactGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="tr-glyph" aria-hidden>
      <path
        className="tr-gs"
        d="M36 36 h48 a12 12 0 0 1 12 12 v22 a12 12 0 0 1 -12 12 h-30 l-16 14 v-14 h-2 a12 12 0 0 1 -12 -12 v-22 a12 12 0 0 1 12 -12 z"
        pathLength={100}
      />
      <circle className="tr-gf" cx="46" cy="58" r="4" />
      <circle className="tr-gf" cx="60" cy="58" r="4" />
      <circle className="tr-gf" cx="74" cy="58" r="4" />
    </svg>
  );
}

const GLYPHS = {
  unit: UnitGlyph,
  seal: SealGlyph,
  contact: ContactGlyph,
} as const;

export default function A003ThreeInfoCategories({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const filled = state === "category-questions-filled";

  return (
    <div className={`tr-scene scene-pad tr-phase-${filled ? 1 : 0}`}>
      <header className="tr-head">
        <div className="tr-head-main">
          <p className="tr-kicker">接下来 · 准备信息</p>
          <h1 className="tr-title">
            信息分<em>三类</em>整理
          </h1>
        </div>
        <p className="tr-head-note">准备信息 · 三类并列</p>
      </header>

      <div className="rule tr-head-rule" />

      <ol className={`tr-cards${filled ? " is-filled" : ""}`}>
        {CATEGORIES.map((category, i) => {
          const Glyph = GLYPHS[category.glyph];
          return (
            <li
              key={category.id}
              className="tr-card"
              data-index={category.id}
              style={{ "--tr-i": String(i) } as CSSProperties}
            >
              <div className="tr-card-head">
                <span className="tr-card-id hero-num">{category.id}</span>
                <span className="tr-card-tag">信息类别</span>
              </div>
              <p className="tr-card-name">{category.name}</p>
              <div className="tr-card-wm" aria-hidden>
                <Glyph />
              </div>
              <div className="tr-card-spacer" />
              <div className="rule tr-card-rule" />
              <div className="tr-card-answer">
                <div className="tr-card-q">
                  <p className="tr-q-kicker">回答</p>
                  <p className="tr-q-text">{category.question}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
