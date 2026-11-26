import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006Chapter.css";

const states = ["actions-complete", "feedback-direction"] as const;

const ACTIONS = [
  {
    no: "01",
    kicker: "动作 01 / TECH",
    name: "关注技术发展",
    sub: "跟踪技术演进的方向",
  },
  {
    no: "02",
    kicker: "动作 02 / MODEL",
    name: "加强模式创新",
    sub: "在运营与服务方式上试新做法",
  },
  {
    no: "03",
    kicker: "动作 03 / LANDING",
    name: "重视应用落地",
    sub: "让应用真正跑起来",
  },
  {
    no: "04",
    kicker: "生态参与 / ECOSYSTEM",
    name: "产业联盟与专业机构活动",
    sub: "在产业协作中保持同步",
  },
] as const;

function ActionGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 200 132" className="a6-glyph" aria-hidden>
        <path className="a6-glyph-line" d="M18 106 H182" />
        <path className="a6-glyph-line" d="M18 106 V22" />
        <path className="a6-glyph-accent" d="M32 92 H66 V74 H100 V56 H134 V38 H168" />
        <path className="a6-glyph-line" d="M158 38 H168 V28" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 200 132" className="a6-glyph" aria-hidden>
        <rect className="a6-glyph-line" x="20" y="22" width="44" height="44" />
        <rect className="a6-glyph-line" x="20" y="76" width="44" height="34" />
        <rect className="a6-glyph-line" x="76" y="22" width="44" height="44" />
        <rect className="a6-glyph-accent" x="102" y="66" width="58" height="44" />
        <path className="a6-glyph-dash" d="M64 44 H76" />
        <path className="a6-glyph-dash" d="M42 66 V76" />
        <path className="a6-glyph-dash" d="M98 44 L131 66" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 200 132" className="a6-glyph" aria-hidden>
        <circle className="a6-glyph-line" cx="100" cy="66" r="46" />
        <circle className="a6-glyph-line" cx="100" cy="66" r="24" />
        <circle className="a6-glyph-accent" cx="100" cy="66" r="7" />
        <path className="a6-glyph-line" d="M100 8 V22" />
        <path className="a6-glyph-line" d="M100 110 V124" />
        <path className="a6-glyph-line" d="M42 66 H56" />
        <path className="a6-glyph-line" d="M144 66 H158" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 132" className="a6-glyph" aria-hidden>
      <circle className="a6-glyph-line" cx="46" cy="56" r="21" />
      <circle className="a6-glyph-line" cx="104" cy="36" r="21" />
      <circle className="a6-glyph-accent" cx="150" cy="82" r="21" />
      <path className="a6-glyph-line" d="M64 48 L85 42" />
      <path className="a6-glyph-line" d="M119 54 L136 68" />
      <path className="a6-glyph-line" d="M62 72 L130 86" />
    </svg>
  );
}

export default function A006Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const directionOn = state === "feedback-direction";

  return (
    <div className={`a6-scene scene-pad a6-state-${state}`}>
      <header className="a6-head">
        <p className="a6-kicker mono">运营进阶 · 持续改进</p>
        <h1 className="a6-title">持续改进与生态参与</h1>
      </header>

      <section className="a6-track">
        <div className="a6-plates">
          {ACTIONS.map((action, i) => (
            <article
              key={action.no}
              className={`a6-plate${i === 3 ? " a6-plate--eco" : ""}`}
              style={{ "--a6-i": String(i) } as CSSProperties}
            >
              <span className="a6-plate-no hero-num" aria-hidden>
                {action.no}
              </span>
              <span className="a6-plate-kicker mono">{action.kicker}</span>
              <h2 className="a6-plate-name">{action.name}</h2>
              <p className="a6-plate-sub">{action.sub}</p>
              <div className="a6-plate-glyph" aria-hidden>
                <ActionGlyph index={i} />
              </div>
              <span className="a6-plate-drain" aria-hidden />
            </article>
          ))}
        </div>

        <div className="a6-collect" aria-hidden={!directionOn}>
          <span className="a6-collect-drop" />
        </div>
      </section>

      <footer className="a6-direction" aria-hidden={!directionOn}>
        <div className="a6-dir-from">
          <span className="a6-dir-kicker mono">现在的状态</span>
          <strong className="a6-dir-now">维持现状</strong>
        </div>
        <div className="a6-dir-move">
          <span className="a6-dir-label mono">转向</span>
          <span className="a6-dir-arrow" aria-hidden />
        </div>
        <div className="a6-dir-to">
          <span className="a6-dir-kicker mono">持续改进的方向</span>
          <strong className="a6-dir-goal">
            围绕应用反馈<span>不断调整</span>
          </strong>
        </div>
        <svg className="a6-dir-loop" viewBox="0 0 92 92" aria-hidden>
          <path className="a6-loop-line" d="M14 52 C14 22 78 22 78 50" />
          <path className="a6-loop-head" d="M68 40 L78 52 L62 56" />
        </svg>
      </footer>
    </div>
  );
}
