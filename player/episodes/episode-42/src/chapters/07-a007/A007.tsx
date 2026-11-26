import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A007.css";

const states = [
  "object-carrier-attached",
  "actions-listed",
  "comparison-sharpened",
] as const;

const ACTIONS = ["数据采集", "远程抄表", "安全监管", "全生命周期管理"] as const;

function GasMeterGlyph() {
  return (
    <svg className="gx-glyph" viewBox="0 0 150 120" aria-hidden>
      <rect x="18" y="26" width="114" height="70" rx="6" className="gx-struct" />
      <circle cx="52" cy="61" r="20" className="gx-accent-stroke" />
      <line x1="52" y1="61" x2="62" y2="51" className="gx-struct" />
      <line x1="84" y1="48" x2="116" y2="48" className="gx-soft" />
      <line x1="84" y1="60" x2="116" y2="60" className="gx-soft" />
      <line x1="84" y1="72" x2="104" y2="72" className="gx-soft" />
      <line x1="36" y1="96" x2="36" y2="106" className="gx-soft" />
      <line x1="114" y1="96" x2="114" y2="106" className="gx-soft" />
    </svg>
  );
}

function ChipGlyph() {
  return (
    <svg className="gx-glyph" viewBox="0 0 150 120" aria-hidden>
      <rect x="46" y="34" width="58" height="52" rx="4" className="gx-struct" />
      <rect x="58" y="46" width="34" height="28" rx="2" className="gx-accent-stroke" />
      <line x1="46" y1="48" x2="34" y2="48" className="gx-soft" />
      <line x1="46" y1="60" x2="34" y2="60" className="gx-soft" />
      <line x1="46" y1="72" x2="34" y2="72" className="gx-soft" />
      <line x1="104" y1="48" x2="116" y2="48" className="gx-soft" />
      <line x1="104" y1="60" x2="116" y2="60" className="gx-soft" />
      <line x1="104" y1="72" x2="116" y2="72" className="gx-soft" />
      <path d="M66 60 L74 68 L86 52" className="gx-accent-stroke" />
    </svg>
  );
}

export default function A007({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const actions = step >= 1;
  const compared = step >= 2;

  return (
    <div className="gx-scene scene-pad">
      <header className="gx-head">
        <h1 className="gx-title">燃气：对象—安全芯片—动作</h1>
        <div className="gx-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="gx-main">
        <section className="gx-left">
          <div className="gx-pair">
            <article className="gx-card gx-object">
              <span className="gx-kicker">01 对象</span>
              <p className="gx-name">入户燃气表</p>
              <GasMeterGlyph />
            </article>
            <article className="gx-card gx-carrier">
              <span className="gx-kicker">02 载体</span>
              <p className="gx-name">终端内安全芯片</p>
              <ChipGlyph />
            </article>
          </div>

          <article className={`gx-action${actions ? " is-on" : ""}`}>
            <span className="gx-kicker">03 动作</span>
            <ul className="gx-actions">
              {ACTIONS.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </article>

          <div className={`gx-diff${compared ? " is-on" : ""}`}>
            <span className="gx-diff-label">跟热力比，更突出的是</span>
            <p className="gx-diff-item">表具身份的持续管理</p>
            <p className="gx-diff-item">整条监管链路</p>
          </div>
        </section>

        <figure className="gx-media">
          <div className="gx-media-frame">
            <img src={m002} alt="占位图：匿名入户燃气表现场语境；教材原图待提供" />
            <span className="gx-media-tag">占位图 · 原图待提供</span>
          </div>
          <figcaption className="gx-media-cap">匿名入户燃气表现场语境</figcaption>
        </figure>
      </div>
    </div>
  );
}
