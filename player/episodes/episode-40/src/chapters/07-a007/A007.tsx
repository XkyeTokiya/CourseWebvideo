import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";

const states = ["auth-stage-set", "governance-stage-set", "application-stage-set"] as const;
type A007State = (typeof states)[number];

const STATIONS = [
  { idx: "01", name: "安全认证服务", duty: "设备接入，先证明自己可信", x: 80, y: 430 },
  { idx: "02", name: "标识服务平台", duty: "标识、设备、用户的注册和管理", x: 640, y: 260 },
  { idx: "03", name: "业务云平台", duty: "面向具体应用，组织并呈现数据", x: 1200, y: 90 },
] as const;

export default function A007Chapter({ step }: ChapterStepProps) {
  const state: A007State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);

  return (
    <div className={`a7-scene scene-pad is-${state}`}>
      <header className="a7-head">
        <p className="a7-kicker">上层服务 · 三段分工</p>
        <h1 className="a7-title">
          上层服务<em>各管一段</em>
        </h1>
      </header>

      <div className="a7-main">
        <svg
          className="a7-track"
          viewBox="0 0 1700 803"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            className={`a7-link${stateIndex >= 1 ? " is-on" : ""}`}
            d="M500 545 C 560 545 570 415 640 375"
            pathLength={1}
          />
          <path
            className={`a7-link${stateIndex >= 2 ? " is-on" : ""}`}
            d="M1060 375 C 1120 375 1130 245 1200 205"
            pathLength={1}
          />
        </svg>

        {STATIONS.map((station, i) => {
          const on = stateIndex >= i;
          return (
            <article
              key={station.idx}
              className={`a7-station${on ? " is-on" : ""}`}
              style={
                {
                  left: `${station.x}px`,
                  top: `${station.y}px`,
                  "--a7-i": String(i),
                } as CSSProperties
              }
            >
              {on ? (
                <>
                  <header className="a7-station-head">
                    <span className="a7-station-idx hero-num">{station.idx}</span>
                    <span className="a7-station-role">服务角色</span>
                  </header>
                  <span className="a7-station-name">{station.name}</span>
                  <p className="a7-station-duty">{station.duty}</p>
                </>
              ) : (
                <span className="a7-station-ghost">下一段 · 待接入</span>
              )}
            </article>
          );
        })}

        <div className={`a7-result${stateIndex >= 2 ? " is-on" : ""}`}>
          <span className="a7-result-tag">应用一侧</span>
          <span className="a7-result-text">把数据组织成应用能用的形式</span>
        </div>

        <div className="a7-base" aria-hidden>
          <span className="a7-base-dot" />
          <span className="a7-base-label">设备接入服务</span>
        </div>
      </div>
    </div>
  );
}
