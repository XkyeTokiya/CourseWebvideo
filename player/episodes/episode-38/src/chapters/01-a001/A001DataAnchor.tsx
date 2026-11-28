import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001DataAnchor.css";

const stateByStep = [
  "collection-scene",
  "ownership-gap",
  "identity-anchor",
] as const;

const DATA_POINTS = ["温度", "压力", "位置"] as const;

const SATELLITES: ReadonlyArray<readonly [number, number]> = [
  [34, 56],
  [166, 78],
  [128, 172],
];

function SensorGlyph() {
  return (
    <svg viewBox="0 0 150 120" className="da-sensor" aria-hidden>
      <rect x="16" y="62" width="56" height="40" className="da-sensor-box" />
      <line x1="44" y1="62" x2="44" y2="40" className="da-sensor-stem" />
      <circle cx="44" cy="36" r="6" className="da-sensor-dot" />
      <path d="M60 20 a24 24 0 0 1 0 32" className="da-sensor-wave" style={{ "--i": "0" } as CSSProperties} />
      <path d="M70 10 a36 36 0 0 1 0 52" className="da-sensor-wave" style={{ "--i": "1" } as CSSProperties} />
      <path d="M80 0 a48 48 0 0 1 0 72" className="da-sensor-wave" style={{ "--i": "2" } as CSSProperties} />
      <line x1="16" y1="112" x2="132" y2="112" className="da-sensor-floor" />
    </svg>
  );
}

function AnchorGlyph() {
  return (
    <svg viewBox="0 0 200 200" className="da-anchor-glyph" aria-hidden>
      <circle cx="100" cy="100" r="54" className="da-anchor-ring" />
      <circle cx="100" cy="100" r="28" className="da-anchor-ring-inner" />
      <line x1="100" y1="26" x2="100" y2="174" className="da-anchor-cross" />
      <line x1="26" y1="100" x2="174" y2="100" className="da-anchor-cross" />
      <circle cx="100" cy="100" r="9" className="da-anchor-core" />
      {SATELLITES.map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <line x1={x} y1={y} x2="100" y2="100" className="da-anchor-spoke" style={{ "--i": String(i) } as CSSProperties} />
          <circle cx={x} cy={y} r="10" className="da-anchor-sat" style={{ "--i": String(i) } as CSSProperties} />
        </g>
      ))}
    </svg>
  );
}

export default function A001DataAnchor({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const gapVisible = state !== "collection-scene";
  const anchorVisible = state === "identity-anchor";

  return (
    <section className="da-scene scene-pad" data-state={state} aria-label="A001 数据归属从哪来">
      <header className="da-head">
        <h1 className="da-title">
          数据知道自己来自<em>哪台设备</em>吗？
        </h1>
        <p className="da-support">数据本身不会主动说明自己属于哪台设备、哪个人</p>
      </header>

      <div className="da-main">
        <figure className="da-media">
          <div className="da-photo">
            <img src={m001} alt="工业现场设备与采集场景的占位图，正式图待提供" />
            <span className="da-photo-tag">占位图 · 正式图待提供</span>
          </div>
          <figcaption className="da-media-cap">
            <span className="da-cap-main">工业现场 · 设备与采集</span>
            <span className="da-cap-sub">场景语境</span>
          </figcaption>
          <div className="da-tray" aria-label="现场采集的数据">
            <span className="da-tray-label">现场采集</span>
            <ul className="da-chips">
              {DATA_POINTS.map((point, i) => (
                <li
                  key={point}
                  className="da-chip"
                  style={{ "--i": String(i) } as CSSProperties}
                >
                  <span className="da-chip-dot" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </figure>

        <div className="da-ladder">
          <div className="da-row">
            <article className={`da-card da-collect${anchorVisible ? " is-weak" : ""}`}>
              <span className="da-card-idx hero-num">01</span>
              <p className="da-kicker">采集动作</p>
              <p className="da-collect-title">设备装上传感器</p>
              <p className="da-collect-sub">温度、压力、位置都能采到</p>
              <SensorGlyph />
            </article>

            <article
              className={`da-card da-gap${gapVisible ? " is-on" : ""}${anchorVisible ? " is-weak" : ""}`}
            >
              <span className="da-card-idx hero-num">02</span>
              <div className="da-gap-body" aria-hidden={!gapVisible}>
                <p className="da-kicker is-warning">归属缺口</p>
                <p className="da-gap-q">这些数据属于哪台设备？</p>
                <div className="da-slot">
                  <span className="da-slot-key">归属</span>
                  <span className="da-slot-blank" />
                  <span className="da-slot-mark">?</span>
                </div>
                <p className="da-gap-sub">数据不会主动开口，不会告诉你它属于谁</p>
              </div>
            </article>
          </div>

          <div className="da-bridge" aria-hidden>
            <span className="da-bridge-line" />
            <span className="da-bridge-node" />
          </div>

          <article className={`da-card da-anchor${anchorVisible ? " is-on" : ""}`}>
            <span className="da-card-idx hero-num">03</span>
            <div className="da-anchor-copy" aria-hidden={!anchorVisible}>
              <p className="da-kicker is-anchor">身份锚点</p>
              <p className="da-def">
                {"工业ID："}
                <br />
                {"工业对象在系统中的身份锚点"}
              </p>
            </div>
            <AnchorGlyph />
          </article>
        </div>
      </div>

      <div className={`da-takeaway${anchorVisible ? " is-on" : ""}`}>
        <span className="da-takeaway-rule" aria-hidden />
        <p className="da-takeaway-text">
          让后面产生的每一条数据，都能持续关联到<em>同一个明确的工业对象</em>
        </p>
      </div>
    </section>
  );
}
