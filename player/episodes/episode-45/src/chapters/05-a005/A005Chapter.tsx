import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005Chapter.css";

const states = [
  "target-and-boundary",
  "three-services-equal",
  "convenience-goal",
  "landing-verdict",
] as const;


function ServiceGlyph({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 150 110" className="a5-glyph" aria-hidden>
        <path className="a5-glyph-line" d="M18 30 H92 L132 55 L92 80 H18 Z" />
        <circle className="a5-glyph-accent" cx="44" cy="55" r="8" />
        <path className="a5-glyph-line" d="M78 55 H104" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 150 110" className="a5-glyph" aria-hidden>
        <circle className="a5-glyph-line" cx="75" cy="55" r="12" />
        <circle className="a5-glyph-line" cx="20" cy="24" r="8" />
        <circle className="a5-glyph-line" cx="20" cy="86" r="8" />
        <circle className="a5-glyph-accent" cx="130" cy="55" r="8" />
        <path className="a5-glyph-line" d="M28 30 L63 48" />
        <path className="a5-glyph-line" d="M28 80 L63 62" />
        <path className="a5-glyph-line" d="M87 55 H122" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 150 110" className="a5-glyph" aria-hidden>
      <rect className="a5-glyph-line" x="30" y="18" width="40" height="34" />
      <rect className="a5-glyph-line" x="80" y="18" width="40" height="34" />
      <rect className="a5-glyph-line" x="30" y="60" width="40" height="34" />
      <rect className="a5-glyph-accent" x="80" y="60" width="40" height="34" />
    </svg>
  );
}

const SERVICES = [
  { no: "01", name: "标识注册", sub: "标识注册服务" },
  { no: "02", name: "标识解析", sub: "标识解析服务" },
  { no: "03", name: "标识应用", sub: "标识应用服务" },
] as const;

export default function A005Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const goalOn = state === "convenience-goal" || state === "landing-verdict";
  const verdictOn = state === "landing-verdict";

  return (
    <div className={`a5-scene scene-pad a5-state-${state}`}>
      <header className="a5-head">
        <p className="a5-kicker mono">服务对象 · 基本服务</p>
        <h1 className="a5-title">服务对象是企业节点</h1>
      </header>

      <section className="a5-target">
        <span className="a5-target-kicker mono">服务对象</span>
        <strong className="a5-target-name">企业节点</strong>
        <span className="a5-target-boundary">
          <span className="mono">服务边界</span>
          按行业、区域、场景调整
        </span>
      </section>

      <div className="a5-goal" aria-hidden={!goalOn}>
        <span className="a5-goal-kicker mono">共同服务目标</span>
        <span className="a5-goal-word">便捷</span>
        <span className="a5-goal-note">三类服务共同的服务目标，不是数值承诺</span>
        <svg className="a5-goal-rail" viewBox="0 0 1700 18" preserveAspectRatio="none" aria-hidden>
          <path className="a5-goal-rail-line" d="M274 3 H1426" />
          <path className="a5-goal-rail-tick" d="M274 3 V17" />
          <path className="a5-goal-rail-tick" d="M850 3 V17" />
          <path className="a5-goal-rail-tick" d="M1426 3 V17" />
        </svg>
      </div>

      <div className="a5-cards">
        {SERVICES.map((service, i) => (
          <article
            key={service.no}
            className="a5-card"
            style={{ "--a5-i": String(i) } as CSSProperties}
          >
            <span className="a5-card-ghost hero-num" aria-hidden>
              {service.no}
            </span>
            <div className="a5-card-inner">
              <span className="a5-card-kicker mono">{`SERVICE ${service.no}`}</span>
              <span className="a5-card-name">{service.name}</span>
              <span className="a5-card-sub">{service.sub}</span>
            </div>
            <div className="a5-card-glyph" aria-hidden>
              <ServiceGlyph index={i} />
            </div>
          </article>
        ))}
      </div>

      <footer className="a5-verdict" aria-hidden={!verdictOn}>
        <div className="a5-verdict-cell a5-verdict-cell--bad">
          <span className="a5-verdict-mark" aria-hidden>
            ×
          </span>
          <div className="a5-verdict-copy">
            <span className="a5-verdict-kicker mono">不算真正落地</span>
            <strong className="a5-verdict-claim">只看平台上线</strong>
          </div>
        </div>
        <span className="a5-verdict-divider" aria-hidden />
        <div className="a5-verdict-cell a5-verdict-cell--good">
          <span className="a5-verdict-mark" aria-hidden>
            ✓
          </span>
          <div className="a5-verdict-copy">
            <span className="a5-verdict-kicker mono">落地判断</span>
            <strong className="a5-verdict-claim">应用场景在被持续使用</strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
