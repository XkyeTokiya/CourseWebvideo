import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A003.css";

const states = ["object-types-listed", "determination-shown"] as const;

function MeterGlyph() {
  return (
    <svg className="ob-glyph" viewBox="0 0 160 120" aria-hidden>
      <circle cx="80" cy="56" r="38" className="ob-struct" />
      <line x1="80" y1="56" x2="104" y2="34" className="ob-accent-stroke ob-needle" />
      <circle cx="80" cy="56" r="4" className="ob-accent-fill" />
      <line x1="80" y1="22" x2="80" y2="30" className="ob-soft" />
      <line x1="80" y1="82" x2="80" y2="90" className="ob-soft" />
      <line x1="46" y1="56" x2="54" y2="56" className="ob-soft" />
      <line x1="106" y1="56" x2="114" y2="56" className="ob-soft" />
      <line x1="62" y1="94" x2="98" y2="94" className="ob-struct" />
    </svg>
  );
}

function ValveGlyph() {
  return (
    <svg className="ob-glyph" viewBox="0 0 160 120" aria-hidden>
      <line x1="12" y1="66" x2="148" y2="66" className="ob-struct" />
      <path d="M56 44 L80 66 L56 88 Z" className="ob-soft-fill" />
      <path d="M104 44 L80 66 L104 88 Z" className="ob-soft-fill" />
      <line x1="80" y1="66" x2="80" y2="30" className="ob-struct" />
      <circle cx="80" cy="26" r="12" className="ob-accent-stroke" />
      <line x1="68" y1="26" x2="92" y2="26" className="ob-soft" />
      <line x1="80" y1="14" x2="80" y2="38" className="ob-soft" />
    </svg>
  );
}

function RigGlyph() {
  return (
    <svg className="ob-glyph" viewBox="0 0 160 120" aria-hidden>
      <line x1="18" y1="104" x2="142" y2="104" className="ob-soft" />
      <rect x="34" y="54" width="80" height="46" rx="3" className="ob-struct" />
      <rect x="44" y="62" width="30" height="20" rx="2" className="ob-soft-fill" />
      <line x1="88" y1="66" x2="104" y2="66" className="ob-soft" />
      <line x1="88" y1="78" x2="104" y2="78" className="ob-soft" />
      <line x1="34" y1="100" x2="34" y2="108" className="ob-soft" />
      <line x1="114" y1="100" x2="114" y2="108" className="ob-soft" />
      <line x1="122" y1="54" x2="122" y2="24" className="ob-struct" />
      <line x1="122" y1="24" x2="52" y2="24" className="ob-struct" />
      <line x1="52" y1="24" x2="52" y2="34" className="ob-accent-stroke" />
      <path d="M45 34 h14 v5 a7 7 0 0 1 -14 0 z" className="ob-accent-fill" />
    </svg>
  );
}

function MachineGlyph() {
  return (
    <svg className="ob-glyph" viewBox="0 0 160 120" aria-hidden>
      <rect x="22" y="26" width="84" height="60" rx="3" className="ob-struct" />
      <circle cx="48" cy="56" r="15" className="ob-accent-stroke" />
      <circle cx="48" cy="56" r="5" className="ob-soft" />
      <circle cx="84" cy="56" r="11" className="ob-accent-stroke" />
      <circle cx="84" cy="56" r="4" className="ob-soft" />
      <line x1="16" y1="98" x2="146" y2="98" className="ob-struct" />
      <circle cx="32" cy="92" r="5" className="ob-soft" />
      <circle cx="56" cy="92" r="5" className="ob-soft" />
      <circle cx="80" cy="92" r="5" className="ob-soft" />
    </svg>
  );
}

function PinGlyph() {
  return (
    <svg className="ob-glyph-sm" viewBox="0 0 110 110" aria-hidden>
      <rect x="12" y="22" width="70" height="54" rx="4" className="ob-struct" />
      <circle cx="47" cy="49" r="17" className="ob-accent-stroke" />
      <line x1="47" y1="26" x2="47" y2="72" className="ob-soft" />
      <line x1="21" y1="49" x2="73" y2="49" className="ob-soft" />
      <circle cx="47" cy="49" r="3.5" className="ob-accent-fill" />
      <line x1="82" y1="88" x2="100" y2="88" className="ob-soft" />
    </svg>
  );
}

function ListGlyph() {
  return (
    <svg className="ob-glyph-sm" viewBox="0 0 110 110" aria-hidden>
      <rect x="20" y="14" width="64" height="84" rx="4" className="ob-struct" />
      <line x1="34" y1="36" x2="70" y2="36" className="ob-soft" />
      <line x1="34" y1="52" x2="70" y2="52" className="ob-soft" />
      <line x1="34" y1="68" x2="58" y2="68" className="ob-soft" />
      <circle cx="34" cy="28" r="2.5" className="ob-accent-fill" />
      <circle cx="34" cy="44" r="2.5" className="ob-accent-fill" />
      <circle cx="34" cy="60" r="2.5" className="ob-accent-fill" />
      <line x1="84" y1="26" x2="98" y2="26" className="ob-soft" />
      <line x1="84" y1="42" x2="98" y2="42" className="ob-soft" />
    </svg>
  );
}

const OBJECTS = [
  { name: "表计", Glyph: MeterGlyph },
  { name: "阀门", Glyph: ValveGlyph },
  { name: "大型装备", Glyph: RigGlyph },
  { name: "生产设备", Glyph: MachineGlyph },
] as const;

export default function A003({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const determined = state === "determination-shown";

  return (
    <div className="ob-scene scene-pad">
      <header className="ob-head">
        <div className="ob-head-text">
          <p className="ob-kicker">维度一</p>
          <h1 className="ob-title">对象类型</h1>
          <p className="ob-sub">对象是什么类型的设备</p>
        </div>
        <div className="ob-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className={`ob-main${determined ? " is-on" : ""}`}>
        <section className="ob-left">
          <p className="ob-panel-label">四类对象</p>
          <div className="ob-grid">
            {OBJECTS.map((item, i) => (
              <article
                className="ob-tile"
                key={item.name}
                style={{ ["--ob-i" as string]: String(i) }}
              >
                <item.Glyph />
                <p className="ob-tile-name">{item.name}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="ob-link" aria-hidden>
          <svg className="ob-arrow" viewBox="0 0 150 60">
            <line x1="8" y1="30" x2="128" y2="30" pathLength={1} className="ob-arrow-line" />
            <path d="M120 18 L144 30 L120 42 Z" className="ob-arrow-head" />
          </svg>
          <p className="ob-link-label">决定</p>
        </div>

        <section className="ob-right">
          <span className="ob-right-q" aria-hidden>?</span>
          <p className="ob-panel-label">决定了</p>
          <article className="ob-effect">
            <PinGlyph />
            <p>
              载体<em>装在哪里</em>
            </p>
          </article>
          <article className="ob-effect">
            <ListGlyph />
            <p>
              管的又是<em>什么东西</em>
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}
