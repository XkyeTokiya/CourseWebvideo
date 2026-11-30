import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008NoRanking.css";

const states = ["ranking-rejected", "substitution-rejected"] as const;

function RankGlyph() {
  return (
    <svg viewBox="0 0 170 100" className="rk-glyph" aria-hidden>
      <line x1="14" y1="88" x2="156" y2="88" className="rk-glyph-baseline" />
      <rect x="24" y="56" width="30" height="32" className="rk-glyph-bar" />
      <rect x="70" y="28" width="30" height="60" className="rk-glyph-bar" />
      <rect x="116" y="44" width="30" height="44" className="rk-glyph-bar" />
      <line x1="34" y1="18" x2="138" y2="92" className="rk-glyph-slash" />
    </svg>
  );
}

function DiffGlyph() {
  return (
    <svg viewBox="0 0 160 90" className="rk-card-glyph" aria-hidden>
      <path d="M18 45 h36" className="rk-glyph-path" />
      <path d="M54 45 q22 0 32 -20 h44" className="rk-glyph-path" />
      <path d="M54 45 q22 0 32 20 h44" className="rk-glyph-path" />
    </svg>
  );
}

function ScaleGlyph() {
  return (
    <svg viewBox="0 0 160 90" className="rk-card-glyph" aria-hidden>
      <line x1="16" y1="66" x2="144" y2="66" className="rk-glyph-path" />
      {[36, 58, 80, 102, 124].map((x) => (
        <line key={x} x1={x} y1="58" x2={x} y2="74" className="rk-glyph-tick" />
      ))}
      <line x1="118" y1="20" x2="42" y2="60" className="rk-glyph-slash" />
    </svg>
  );
}

function NotEqualGlyph() {
  return (
    <svg viewBox="0 0 160 90" className="rk-card-glyph" aria-hidden>
      <line x1="52" y1="32" x2="108" y2="32" className="rk-glyph-neq" />
      <line x1="52" y1="58" x2="108" y2="58" className="rk-glyph-neq" />
      <line x1="104" y1="22" x2="56" y2="68" className="rk-glyph-slash" />
    </svg>
  );
}

export default function A008NoRanking({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const substitution = state === "substitution-rejected";

  return (
    <div className={`rk-scene scene-pad${substitution ? " is-substitution" : ""}`}>
      <header className="rk-head">
        <div className="rk-head-main">
          <p className="rk-kicker">A008 · 比较边界</p>
          <h1 className="rk-title">不拿“谁更安全”排座次</h1>
        </div>
        <div className="rk-head-side">
          <p className="rk-head-tag">能力不同 · 不排序 · 不替代</p>
          <p className="rk-head-note">比较回到具体方案</p>
        </div>
      </header>

      <section className="rk-rule card">
        <div className="rk-rule-glyph">
          <RankGlyph />
        </div>
        <div className="rk-rule-copy">
          <span className="rk-rule-label">被排除的比较方式</span>
          <p className="rk-rule-text">“谁更安全？”</p>
        </div>
        <p className="rk-rule-note">没有统一刻度，排不出座次</p>
      </section>

      <div className="rk-cards">
        <article className="rk-card card">
          <span className="rk-card-idx hero-num">01</span>
          <DiffGlyph />
          <p className="rk-card-title">密码能力和应用方式不同</p>
          <p className="rk-card-note">两套能力走的是不同路径，没有统一刻度</p>
        </article>

        <article className="rk-card card">
          <span className="rk-card-idx hero-num">02</span>
          <ScaleGlyph />
          <p className="rk-card-title">一句笼统的“谁更安全”，盖不住具体方案</p>
          <p className="rk-card-note">比较要回到方案设计本身</p>
        </article>

        <article className="rk-card rk-card--substitution card" aria-hidden={!substitution}>
          <span className="rk-card-idx hero-num">03</span>
          <NotEqualGlyph />
          <p className="rk-card-title rk-card-title--strong">谁也不替代谁</p>
          <p className="rk-card-note">
            SM2 能用于会话协商，不等于完整的注册接口；SM1 用于数据加密，也不等于固定格式的数据内容
          </p>
        </article>
      </div>
    </div>
  );
}
