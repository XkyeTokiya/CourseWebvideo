import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009Chapter.css";

const states = ["change-states-posed", "institutional-exit"] as const;

function ChangeGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 220 120" className="a9-glyph" aria-hidden>
        <rect className="a9-glyph-line" x="18" y="20" width="56" height="30" />
        <rect className="a9-glyph-line" x="18" y="70" width="56" height="30" />
        <path className="a9-glyph-accent" d="M86 35 H158" />
        <path className="a9-glyph-accent" d="M148 25 L160 35 L148 45" />
        <path className="a9-glyph-line" d="M158 85 H86" />
        <path className="a9-glyph-line" d="M96 75 L84 85 L96 95" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 120" className="a9-glyph" aria-hidden>
      <path className="a9-glyph-line" d="M42 104 V26 H102 V104" />
      <path className="a9-glyph-line" d="M42 104 H26" />
      <path className="a9-glyph-line" d="M102 104 H118" />
      <path className="a9-glyph-accent" d="M110 65 H184" />
      <path className="a9-glyph-accent" d="M172 53 L186 65 L172 77" />
    </svg>
  );
}

export default function A009Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const exitOn = state === "institutional-exit";

  return (
    <div className={`a9-scene scene-pad a9-state-${state}`}>
      <header className="a9-head">
        <p className="a9-kicker mono">责任变化 · 制度出口</p>
        <h1 className="a9-title">责任变化的制度出口</h1>
      </header>

      <div className="a9-main">
        <div className="a9-changes">
          <article
            className="a9-change"
            style={{ "--a9-i": "0" } as CSSProperties}
          >
            <span className="a9-change-kicker mono">变化 01 / 主体</span>
            <h2 className="a9-change-name">责任主体变更</h2>
            <p className="a9-change-sub">由谁承担运营责任发生变化</p>
            <div className="a9-change-glyph" aria-hidden>
              <ChangeGlyph index={0} />
            </div>
          </article>

          <article
            className="a9-change"
            style={{ "--a9-i": "1" } as CSSProperties}
          >
            <span className="a9-change-kicker mono">变化 02 / 退出</span>
            <h2 className="a9-change-name">退出经营</h2>
            <p className="a9-change-sub">不再继续开展运营</p>
            <div className="a9-change-glyph" aria-hidden>
              <ChangeGlyph index={1} />
            </div>
          </article>
        </div>

        <div className="a9-bridges" aria-hidden>
          <svg viewBox="0 0 120 770" preserveAspectRatio="none">
            <path className="a9-bridge" d="M0 190 C62 190 58 385 120 385" />
            <path className="a9-bridge" d="M0 590 C62 590 58 385 120 385" />
            <path className="a9-bridge-head" d="M102 371 L120 385 L102 399" />
          </svg>
        </div>

        <aside className="a9-exit">
          <div className="a9-exit-ghost" aria-hidden>
            <span className="a9-exit-ghost-label mono">制度出口</span>
            <span className="a9-exit-ghost-line" />
            <span className="a9-exit-ghost-line" />
            <span className="a9-exit-ghost-line" />
          </div>
          <div className="a9-exit-filled" aria-hidden={!exitOn}>
            <span className="a9-exit-kicker mono">制度出口 / INSTITUTIONAL EXIT</span>
            <h2 className="a9-exit-name">
              <span>向电信管理机构</span>
              <span>提出申请</span>
            </h2>
            <div className="a9-exit-rule" aria-hidden />
            <p className="a9-exit-note">这是责任变化的制度出口</p>
            <p className="a9-exit-sub">不是已公开的线上流程</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
