import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const states = ["boundary-contrast", "feature-not-guarantee"] as const;

function MechanicalGlyph() {
  return (
    <svg viewBox="0 0 120 76" className="ct-glyph" aria-hidden>
      <rect x="8" y="20" width="42" height="36" className="ct-glyph-block" />
      <rect x="70" y="20" width="42" height="36" className="ct-glyph-block" />
      <line x1="52" y1="38" x2="68" y2="38" className="ct-glyph-gap" />
      <line x1="12" y1="66" x2="108" y2="10" className="ct-glyph-slash" />
    </svg>
  );
}

function OpticalGlyph() {
  return (
    <svg viewBox="0 0 120 76" className="ct-glyph" aria-hidden>
      <rect x="8" y="22" width="44" height="32" className="ct-glyph-block" />
      <ellipse cx="86" cy="38" rx="18" ry="11" className="ct-glyph-eye" />
      <circle cx="86" cy="38" r="5" className="ct-glyph-pupil" />
      <line x1="56" y1="38" x2="66" y2="38" className="ct-glyph-gap" />
      <line x1="12" y1="66" x2="108" y2="10" className="ct-glyph-slash" />
    </svg>
  );
}

const NOT_EQUALS = [
  "能在无限远的距离上读",
  "有任何遮挡都能读",
  "在任何环境条件下都一样稳定",
] as const;

export default function A004({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const pivotOn = phase >= 1;

  return (
    <div className={`ct-scene scene-pad ct-phase-${phase}`}>
      <header className="ct-head">
        <h1 className="ct-title">“非接触”不是万能保证</h1>
      </header>

      <div className="ct-body">
        <section className="ct-side ct-side--known">
          <span className="ct-side-tag">已排除</span>
          <div className="ct-known-items">
            <div className="ct-known-item">
              <MechanicalGlyph />
              <p>机械接触</p>
            </div>
            <div className="ct-known-item">
              <OpticalGlyph />
              <p>光学接触</p>
            </div>
          </div>
          <p className="ct-known-note">“非接触”只排除了这两种接触</p>
        </section>

        <span className="ct-divider" aria-hidden />

        <section className="ct-side ct-side--unknown">
          <span className="ct-side-tag is-warning">未声明</span>
          <ul className="ct-unknown-list">
            {NOT_EQUALS.map((text, i) => (
              <li key={text} className="ct-unknown-item" style={{ ["--ct-i" as string]: String(i) }}>
                <span className="ct-neq" aria-hidden>
                  ≠
                </span>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={`ct-pivot${pivotOn ? " is-on" : ""}`} aria-hidden={!pivotOn}>
        <span className="ct-pivot-tag">判断</span>
        <p className="ct-pivot-text">
          非接触是<em>识别方式的特点</em>，不是万能的性能保证
        </p>
      </div>
    </div>
  );
}
