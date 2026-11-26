import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001.css";
import m001 from "./assets/M001.png";

const states = ["field-data-flowing", "chain-start-marked", "three-needs-listed"] as const;
type A001State = (typeof states)[number];

const NEEDS = [
  {
    index: "01",
    kicker: "身份证明",
    role: "接入",
    text: "设备要接入服务，先向服务侧证明自己是谁",
  },
  {
    index: "02",
    kicker: "安全传输",
    role: "传输",
    text: "数据要安全地送到服务侧",
  },
  {
    index: "03",
    kicker: "按标识查询",
    role: "查询",
    text: "用户拿着标识，能查到对应的业务信息",
  },
] as const;

/** 身份：可核验的身份牌 */
function IdentityGlyph() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden>
      <path d="M22 4 L37 9.5 V20 C37 29.5 31 36 22 40 C13 36 7 29.5 7 20 V9.5 Z" />
      <path d="M15 21 L20 26 L30 15" />
    </svg>
  );
}

/** 传输：上锁的通道 */
function SecureGlyph() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden>
      <rect x="9" y="19" width="26" height="19" />
      <path d="M14 19 V14 A8 8 0 0 1 30 14 V19" />
      <path d="M22 26 V32" />
      <circle cx="22" cy="24" r="2.2" />
    </svg>
  );
}

/** 查询：按标识检索 */
function QueryGlyph() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden>
      <path d="M9 8 H23 L35 20 V36 H9 Z" />
      <circle cx="21" cy="21" r="6.5" />
      <path d="M25.6 25.6 L32 32" />
      <path d="M18 21 H24" />
    </svg>
  );
}

const GLYPHS = [IdentityGlyph, SecureGlyph, QueryGlyph];

/** 数据流曲线：温度 / 压力两条持续波 */
const WAVE_TEMP =
  "M0 132 C 70 132 92 74 152 74 S 252 156 312 156 S 412 92 472 92 S 572 148 632 148 S 732 58 792 58 S 872 112 960 112";
const WAVE_PRESS =
  "M0 168 C 82 168 108 122 170 122 S 272 176 334 176 S 434 112 496 112 S 596 164 658 164 S 758 88 820 88 S 902 136 960 136";

export default function A001Chapter({ step }: ChapterStepProps) {
  const state: A001State = states[step] ?? states[states.length - 1]!;
  const startOn = state !== "field-data-flowing";
  const needsOn = state === "three-needs-listed";

  return (
    <div className={`a1-scene scene-pad is-${state}`}>
      <header className="a1-head">
        <p className="a1-kicker">通用工业现场 · 采集之后</p>
        <h1 className="a1-title">
          现场数据之后，<em>还差什么？</em>
        </h1>
      </header>

      <div className="a1-body">
        <figure className="a1-media">
          <div className="a1-frame">
            <img
              className="a1-photo"
              src={m001}
              alt="通用工业现场的采集场景示意（占位图，待替换为正式场景图）"
            />
            <span className="a1-frame-tag">通用工业现场</span>
            <span className="a1-frame-state">
              <i />
              设备持续运行
            </span>
            <span className="a1-frame-cap">场景示意 · 占位图待替换</span>
          </div>
        </figure>

        <section className="a1-stream" aria-label="现场数据">
          <header className="a1-stream-head">
            <span className="a1-stream-title">
              <i className="dot-accent" />
              现场数据
            </span>
            <span className="a1-stream-live">自开机起持续产生</span>
          </header>

          <div className="a1-trace">
            <svg viewBox="0 0 960 200" preserveAspectRatio="none" aria-hidden>
              <path className="a1-wave-base" d={WAVE_TEMP} pathLength={1} vectorEffect="non-scaling-stroke" />
              <path className="a1-wave-flow" d={WAVE_TEMP} vectorEffect="non-scaling-stroke" />
              <path
                className="a1-wave-base is-press"
                d={WAVE_PRESS}
                pathLength={1}
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="a1-wave-flow is-press"
                d={WAVE_PRESS}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <div className="a1-sensors">
            <span className="a1-sensor">温度</span>
            <span className="a1-sensor">压力</span>
            <span className="a1-sensor is-muted">等现场数据</span>
          </div>
          <p className="a1-stream-foot">数据一直在往外冒</p>
        </section>
      </div>

      <div className={`a1-start${startOn ? " is-on" : ""}`} aria-hidden={!startOn}>
        <span className="a1-start-tag">链条起点</span>
        <p className="a1-start-line">
          采集，只是<em>起点</em>。
        </p>
        <span className="a1-start-bar" />
      </div>

      <div className={`a1-branch${needsOn ? " is-on" : ""}`} aria-hidden={!needsOn}>
        <svg viewBox="0 0 1700 16" preserveAspectRatio="none" aria-hidden>
          <path className="a1-branch-line" d="M850 0 V6" pathLength={1} />
          <path className="a1-branch-line" d="M275 6 H1425" pathLength={1} />
          <path className="a1-branch-line" d="M275 6 V16" pathLength={1} />
          <path className="a1-branch-line" d="M850 6 V16" pathLength={1} />
          <path className="a1-branch-line" d="M1425 6 V16" pathLength={1} />
        </svg>
      </div>

      <ol className={`a1-needs${needsOn ? " is-on" : ""}`} aria-hidden={!needsOn}>
        {NEEDS.map((need, i) => {
          const Glyph = GLYPHS[i]!;
          return (
            <li
              key={need.index}
              className="a1-need card"
              style={{ "--a1-i": String(i) } as CSSProperties}
            >
              <header className="a1-need-head">
                <span className="a1-need-index hero-num">{need.index}</span>
                <span className="a1-need-titles">
                  <span className="a1-need-kicker">{need.kicker}</span>
                  <span className="a1-need-role">{need.role}</span>
                </span>
                <span className="a1-need-glyph">
                  <Glyph />
                </span>
              </header>
              <p className="a1-need-text">{need.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
