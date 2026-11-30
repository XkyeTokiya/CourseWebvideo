import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001.css";

const STATE_BY_STEP = [
  "carrier-reported",
  "questions-complete",
  "route-established",
] as const;
type A001State = (typeof STATE_BY_STEP)[number];

const ROUTE = ["预置身份", "认证", "注册", "上报", "查询"] as const;

function DeviceGlyph() {
  return (
    <svg
      className="a1-device-svg"
      viewBox="0 0 560 300"
      role="img"
      aria-label="一台已装入主动标识载体的工业设备，载体首次上电并向外发出信号"
    >
      <rect className="a1-svg-device" x="20" y="16" width="400" height="268" rx="10" />
      <rect className="a1-svg-panel" x="44" y="42" width="220" height="216" rx="4" />

      {Array.from({ length: 4 }, (_, i) => (
        <line
          key={`vent-${i}`}
          className="a1-svg-vent"
          x1="70"
          y1={90 + i * 38}
          x2="238"
          y2={90 + i * 38}
        />
      ))}

      <circle className="a1-svg-lamp" cx="68" cy="244" r="8" />
      <line className="a1-svg-pin" x1="88" y1="244" x2="236" y2="244" />

      <rect className="a1-svg-slot" x="286" y="92" width="124" height="150" rx="6" />
      <rect className="a1-svg-chip" x="304" y="116" width="88" height="72" rx="4" />
      {Array.from({ length: 4 }, (_, i) => (
        <line
          key={`pin-top-${i}`}
          className="a1-svg-chip-pin"
          x1={320 + i * 20}
          y1="116"
          x2={320 + i * 20}
          y2="104"
        />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <line
          key={`pin-bottom-${i}`}
          className="a1-svg-chip-pin"
          x1={320 + i * 20}
          y1="188"
          x2={320 + i * 20}
          y2="200"
        />
      ))}
      <text className="a1-svg-chip-label" x="348" y="160" textAnchor="middle">
        载体
      </text>

      <circle className="a1-svg-ping" cx="348" cy="152" r="48" />
      <path className="a1-svg-signal a1-svg-signal-1" pathLength="100" d="M 410 118 C 442 92 468 72 492 58" />
      <path className="a1-svg-signal a1-svg-signal-2" pathLength="100" d="M 410 144 C 446 124 472 106 498 92" />
      <path className="a1-svg-signal a1-svg-signal-3" pathLength="100" d="M 410 170 C 442 160 470 148 496 134" />

      <circle className="a1-svg-qcircle" cx="512" cy="52" r="28" />
      <text className="a1-svg-qmark" x="512" y="64" textAnchor="middle">
        ?
      </text>
    </svg>
  );
}

export default function A001({ step }: ChapterStepProps) {
  const state: A001State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const questionsVisible = state !== "carrier-reported";
  const routeVisible = state === "route-established";

  return (
    <div
      className={`a1-scene scene-pad${questionsVisible ? " is-questions" : ""}${routeVisible ? " is-route" : ""}`}
    >
      <header className="a1-head">
        <div className="a1-title-block">
          <p className="a1-kicker">
            <span className="a1-kicker-mark" aria-hidden />
            首次报到 · 主动标识载体
          </p>
          <h1 className="a1-title">
            主动标识的注册与数据上报<span>：一条流程</span>
          </h1>
        </div>
        <div className="a1-status" aria-label="载体身份尚未核验">
          <span className="a1-status-dot" aria-hidden />
          <span>身份：未核验</span>
        </div>
      </header>

      <div className="a1-main">
        <section className="a1-premise" aria-label="载体第一次装到设备上">
          <div className="a1-device-card card">
            <div className="a1-device-head">
              <span>设备侧 / 嵌入式载体</span>
              <span className="a1-power">
                <span className="a1-power-dot" aria-hidden />
                首次上电
              </span>
            </div>
            <DeviceGlyph />
          </div>

          <div className="a1-premise-copy">
            <p className="a1-premise-kicker">设备侧 · 首次报到</p>
            <p className="a1-premise-line">
              一台刚领出来的主动标识载体，
              <span>
                第一次装到设备上，<em>头一回报到</em>。
              </span>
            </p>
          </div>
        </section>

        <section className="a1-questions" aria-label="首次接入需要回答的三个问题">
          <div className="a1-q-lead">
            <p className="a1-q-intro">第一次报到，先要回答</p>
            <div className="a1-q-row is-q1">
              <span className="a1-q-idx">Q1</span>
              <p className="a1-q-text">系统凭什么认它？</p>
            </div>
          </div>

          <div className="a1-q-side">
            <span className="a1-q-mark" aria-hidden>
              ?
            </span>
            <div className="a1-q-row is-q2" aria-hidden={!questionsVisible}>
              <span className="a1-q-idx">Q2</span>
              <p className="a1-q-text">它怎样拿到一个完整的工业标识？</p>
            </div>
            <div className="a1-q-row is-q3" aria-hidden={!questionsVisible}>
              <span className="a1-q-idx">Q3</span>
              <p className="a1-q-text">设备数据怎样送到业务云平台，供客户查询？</p>
            </div>
          </div>
        </section>

        <section className="a1-route" aria-hidden={!routeVisible} aria-label="本集流程路线">
          <div className="a1-route-head">
            <span className="a1-route-kicker">本集路线</span>
            <span className="a1-route-note">从头到尾走一遍</span>
          </div>
          <div className="a1-route-track-wrap">
            <span className="a1-route-line" aria-hidden />
            <ol className="a1-route-track">
              {ROUTE.map((label, i) => (
                <li key={label} style={{ "--a1-i": String(i) } as CSSProperties}>
                  <span className="a1-route-dot" aria-hidden />
                  <span className="a1-route-idx">{`0${i + 1}`}</span>
                  <span className="a1-route-name">{label}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}
