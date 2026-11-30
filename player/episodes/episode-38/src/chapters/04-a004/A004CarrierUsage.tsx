import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004CarrierUsage.css";

const states = ["usage-actions", "examples-equal"] as const;

function FitGlyph() {
  return (
    <svg viewBox="0 0 320 180" className="cu-glyph" aria-hidden>
      <rect x="34" y="38" width="184" height="104" rx="6" className="cu-device" />
      <rect x="86" y="58" width="80" height="64" rx="4" className="cu-socket" />
      <rect x="96" y="66" width="60" height="48" rx="3" className="cu-chip" />
      <line x1="126" y1="66" x2="126" y2="114" className="cu-chip-line" />
      <path d="M248 90 h44 m-12 -12 l12 12 -12 12" className="cu-arrow" />
    </svg>
  );
}

function UseGlyph() {
  return (
    <svg viewBox="0 0 320 180" className="cu-glyph" aria-hidden>
      <rect x="44" y="34" width="118" height="112" rx="8" className="cu-terminal" />
      <rect x="60" y="52" width="86" height="56" rx="4" className="cu-screen" />
      <line x1="60" y1="128" x2="146" y2="128" className="cu-terminal-line" />
      <circle cx="206" cy="88" r="7" className="cu-signal-dot" />
      <path d="M218 72 a22 22 0 0 1 0 32" className="cu-signal-wave" />
      <path d="M228 62 a34 34 0 0 1 0 52" className="cu-signal-wave" />
      <path d="M238 52 a46 46 0 0 1 0 72" className="cu-signal-wave" />
    </svg>
  );
}

export default function A004CarrierUsage({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const exampleOn = active >= 1;

  return (
    <section className="cu-scene scene-pad" data-state={state} aria-label="A004 承载用法与两个例项">
      <header className="cu-head">
        <h1 className="cu-title">只看模组怎么装下、终端怎么用起来</h1>
      </header>

      <div className="cu-main">
        <article className="cu-action cu-action-fit">
          <span className="cu-idx hero-num">01</span>
          <div className="cu-action-copy">
            <p className="cu-kicker">承载动作</p>
            <p className="cu-action-title">模组装下</p>
            <p className="cu-action-sub">模组把主动标识载体装进设备</p>
          </div>
          <FitGlyph />
        </article>

        <span className="cu-between" aria-hidden>→</span>

        <article className="cu-action cu-action-use">
          <span className="cu-idx hero-num">02</span>
          <div className="cu-action-copy">
            <p className="cu-kicker">承载动作</p>
            <p className="cu-action-title">终端用起来</p>
            <p className="cu-action-sub">终端把主动标识载体用起来</p>
          </div>
          <UseGlyph />
        </article>
      </div>

      <div className={`cu-band${exampleOn ? " is-on" : ""}`} aria-hidden={!exampleOn}>
        <span className="cu-band-label">两个例项</span>
        <span className="cu-band-chip">通信模组</span>
        <span className="cu-band-eq" aria-hidden>=</span>
        <span className="cu-band-chip">通信终端</span>
        <span className="cu-band-note">都是主动标识载体的例项</span>
      </div>
    </section>
  );
}
