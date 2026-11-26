import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A004.css";

const states = ["control-channel-shown", "boundary-drawn", "executor-pivot"] as const;
type A004State = (typeof states)[number];

function TerminalGlyph() {
  return (
    <svg viewBox="0 0 96 72" className="a4-terminal-glyph" aria-hidden>
      <rect x="12" y="10" width="72" height="46" />
      <path d="M34 66 H62 M48 56 V66" />
      <path d="M24 24 H44 M24 34 H56" />
      <circle cx="68" cy="42" r="5" />
    </svg>
  );
}

const FLOORS = [0, 1, 2];

export default function A004Chapter({ step }: ChapterStepProps) {
  const state: A004State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const boundaryOn = stateIndex >= 1;
  const pivotOn = stateIndex >= 2;

  return (
    <div className={`a4-scene scene-pad is-${state}`}>
      <header className="a4-head">
        <p className="a4-kicker">终端边界 · 反向控制</p>
        <h1 className="a4-title">
          终端<em>不等于</em>服务平台
        </h1>
      </header>

      <div className="a4-main">
        <section className="a4-left" aria-label="服务侧与终端之间的控制通道">
          <header className="a4-panel-head">
            <span className="a4-panel-tag">控制通道</span>
            <span className="a4-panel-note">不止收数据</span>
          </header>

          <div className="a4-channel">
            <div className="a4-node a4-node-service">
              <span className="a4-node-kicker">服务侧</span>
              <span className="a4-node-name">收数据 · 下发业务控制</span>
            </div>

            <div className="a4-lanes-wrap">
              <span className="a4-lane is-data" aria-hidden />
              <span className="a4-lane is-control" aria-hidden />
              <span className="a4-lane-pulse is-data" aria-hidden />
              <span className="a4-lane-pulse is-control" aria-hidden />
              <span className="a4-lane-label is-data">数据上行</span>
              <span className="a4-lane-label is-control">反向控制</span>
            </div>

            <div className="a4-node a4-node-terminal">
              <TerminalGlyph />
              <span className="a4-node-kicker">终端设备</span>
              <span className="a4-node-name">接受控制的现场设备</span>
            </div>
          </div>

          <p className="a4-left-note">反向控制，是服务侧回到设备的一条通道</p>
        </section>

        <section className={`a4-right${boundaryOn ? " is-on" : ""}`} aria-label="终端定位">
          {boundaryOn ? (
            <div className="a4-boundary">
              <p className="a4-boundary-kicker">终端侧</p>
              <p className="a4-boundary-hero">
                业务动作<em>真正发生</em>的地方
              </p>
              <div className="a4-vs">
                <div className="a4-vs-item is-terminal">
                  <span>终端</span>
                  <small>现场执行</small>
                </div>
                <span className="a4-vs-mark">≠</span>
                <div className="a4-vs-item is-platform">
                  <span>服务平台</span>
                  <small>后台服务</small>
                </div>
              </div>
              <p className="a4-boundary-foot">终端不等于服务平台</p>
            </div>
          ) : (
            <div className="a4-boundary-ghost">
              <span className="a4-boundary-ghost-tag">终端定位</span>
              <span className="a4-boundary-ghost-text">边界 · 待展开</span>
            </div>
          )}
        </section>
      </div>

      <div className={`a4-pivot${pivotOn ? " is-on" : ""}`} aria-hidden={!pivotOn}>
        <span className="a4-pivot-tag">打个比方</span>
        <div className="a4-executor">
          <span className="a4-executor-node">现场一线</span>
          <span className="a4-executor-ground" aria-hidden />
          <span className="a4-executor-label">终端 · 执行者</span>
        </div>
        <span className="a4-pivot-arrow" aria-hidden>
          →
        </span>
        <div className="a4-floors" aria-label="后方不同楼层">
          {FLOORS.map((floor) => (
            <span
              key={floor}
              className="a4-floor"
              style={{ "--a4-i": String(floor) } as CSSProperties}
            />
          ))}
          <span className="a4-floors-label">后方 · 不同楼层</span>
        </div>
        <p className="a4-pivot-text">
          服务相关的事情，由<em>后方不同楼层</em>分别处理
        </p>
      </div>
    </div>
  );
}
