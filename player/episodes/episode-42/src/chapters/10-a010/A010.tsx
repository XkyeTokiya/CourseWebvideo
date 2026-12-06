import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A010.css";

const states = ["monitoring-scene-stated", "difference-pinned"] as const;

function MoldGlyph() {
  return (
    <svg className="mz-mold-svg" viewBox="0 0 220 150" aria-hidden>
      <rect x="24" y="18" width="172" height="44" rx="4" className="mz-struct" />
      <rect x="24" y="88" width="172" height="44" rx="4" className="mz-struct" />
      <rect x="62" y="70" width="96" height="10" rx="2" className="mz-accent-fill" />
      <line x1="24" y1="62" x2="56" y2="70" className="mz-soft" />
      <line x1="196" y1="62" x2="164" y2="70" className="mz-soft" />
      <line x1="64" y1="18" x2="64" y2="8" className="mz-soft" />
      <line x1="156" y1="18" x2="156" y2="8" className="mz-soft" />
      <line x1="64" y1="132" x2="64" y2="142" className="mz-soft" />
      <line x1="156" y1="132" x2="156" y2="142" className="mz-soft" />
      <path d="M98 40 H142" className="mz-accent-stroke mz-draw" pathLength={1} />
      <path d="M110 96 H132" className="mz-accent-stroke" />
    </svg>
  );
}

function ChipGlyph() {
  return (
    <svg className="mz-chip-svg" viewBox="0 0 120 90" aria-hidden>
      <rect x="38" y="26" width="44" height="38" rx="3" className="mz-struct" />
      <rect x="48" y="36" width="24" height="18" rx="2" className="mz-accent-stroke" />
      <line x1="38" y1="36" x2="26" y2="36" className="mz-soft" />
      <line x1="38" y1="45" x2="26" y2="45" className="mz-soft" />
      <line x1="38" y1="54" x2="26" y2="54" className="mz-soft" />
      <line x1="82" y1="36" x2="94" y2="36" className="mz-soft" />
      <line x1="82" y1="45" x2="94" y2="45" className="mz-soft" />
      <line x1="82" y1="54" x2="94" y2="54" className="mz-soft" />
    </svg>
  );
}

function MonitorWave() {
  return (
    <svg className="mz-wave" viewBox="0 0 620 150" aria-hidden>
      <g className="mz-wave-grid">
        <line x1="0" y1="38" x2="620" y2="38" />
        <line x1="0" y1="76" x2="620" y2="76" />
        <line x1="0" y1="114" x2="620" y2="114" />
        <line x1="124" y1="0" x2="124" y2="150" />
        <line x1="248" y1="0" x2="248" y2="150" />
        <line x1="372" y1="0" x2="372" y2="150" />
        <line x1="496" y1="0" x2="496" y2="150" />
      </g>
      <path
        className="mz-wave-line mz-draw"
        pathLength={1}
        d="M0 96 H64 L80 60 L100 116 L118 82 L136 96 H210 L228 96 L240 40 L258 128 L274 84 L292 96 H370 L386 74 L402 108 L418 88 L434 96 H512 L528 58 L546 112 L562 80 L580 96 H620"
      />
      <circle className="mz-wave-head" cx="620" cy="96" r="6" />
    </svg>
  );
}

export default function A010({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const pinned = step >= 1;

  return (
    <div className="mz-scene scene-pad" data-state={state}>
      <header className="mz-head">
        <h1 className="mz-title">智能模具：作业实时监测</h1>
        <div className="mz-head-rule" aria-hidden>
          <span />
        </div>
      </header>

      <div className="mz-main">
        <section className="mz-left">
          <article className="mz-merge">
            <span className="mz-kicker">01 对象 · 载体</span>
            <div className="mz-object-row">
              <p className="mz-object">智能模具装备</p>
              <MoldGlyph />
            </div>
            <div className="mz-link" aria-hidden>
              <span className="mz-link-line" />
              <span className="mz-link-note">装备内集成</span>
            </div>
            <div className="mz-carrier">
              <span className="mz-carrier-name">通信模组</span>
              <ChipGlyph />
            </div>
          </article>

          <article className="mz-action">
            <span className="mz-kicker">02 动作</span>
            <p className="mz-action-line">
              对生产作业情况
              <em>实时监测</em>
            </p>
            <div className="mz-monitor">
              <MonitorWave />
              <span className="mz-live">
                <i aria-hidden />
                监测中
              </span>
              <span className="mz-scan" aria-hidden />
            </div>
            <p className="mz-action-foot">监测对象是作业本身，不是装备的位置</p>
          </article>
        </section>

        <figure className="mz-media">
          <div className="mz-media-frame">
            <img src={m004} alt="车间里合模状态的智能模具装备，侧面接线盒接出通信线缆" />
            <span className="mz-media-tag">智能模具产线</span>
          </div>
          <figcaption className="mz-media-cap">匿名智能模具装备现场语境</figcaption>
        </figure>
      </div>

      <div className={`mz-takeaway${pinned ? " is-on" : ""}`}>
        <span className="mz-takeaway-label">跟大型装备比</span>
        <span className="mz-ghost" aria-hidden>
          ？
        </span>
        <div className="mz-answer">
          <div className="mz-answer-col">
            <span className="mz-answer-key">差别在</span>
            <span className="mz-chip">被监测对象不同</span>
            <span className="mz-chip">生产作业粒度不同</span>
          </div>
          <div className="mz-answer-col mz-answer-col-not">
            <span className="mz-answer-key">不是在</span>
            <span className="mz-strike">换了一套标识原理</span>
          </div>
        </div>
      </div>
    </div>
  );
}
