import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001.css";

/* a001 · A-page A001 — time-anchor-opening
   outline: S-A001 / premise-to-question
   steps: 1 query-at-hand · 2 question-foreground · 3 role-and-route-named */
const stateByStep = [
  "query-at-hand",
  "question-foreground",
  "role-and-route-named",
] as const;

type A001State = (typeof stateByStep)[number];

const visualTone: Record<A001State, string> = {
  "query-at-hand": "is-full",
  "question-foreground": "is-weak",
  "role-and-route-named": "is-soft",
};

export default function A001Chapter({ step }: ChapterStepProps) {
  const state: A001State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const questionOn = state !== "query-at-hand";
  const routeOn = state === "role-and-route-named";

  return (
    <div className="aq-scene scene-pad">
      <div className="aq-grid">
        <div className="aq-left">
          <header className={`aq-head${questionOn ? " is-weak" : ""}`}>
            <h1 className="aq-title">递归解析</h1>
            <p className="aq-sub">一次查询怎样逐级找到企业数据</p>
            <div className="rule aq-rule" />
          </header>

          <div className={`aq-question${questionOn ? " is-on" : ""}`} aria-hidden={!questionOn}>
            <p className="aq-q-lead">但关键的疑问在后面</p>
            <p className="aq-q-hero">
              <span className="aq-seg">这一次的请求，</span>
              <br />
              <span className="aq-seg">
                究竟是<em>谁</em>在一层一层地
              </span>
              <br />
              <span className="aq-seg">替它跑？</span>
            </p>
          </div>

          <div className={`aq-route${routeOn ? " is-on" : ""}`} aria-hidden={!routeOn}>
            <div className="aq-chip aq-chip-from">
              <span className="aq-chip-tag">核心角色</span>
              <span className="aq-chip-name">递归解析</span>
            </div>

            <span className="aq-lane aq-lane-out" aria-hidden />
            <span className="aq-lane-head aq-lane-head-out" aria-hidden />
            <span className="aq-lane aq-lane-back" aria-hidden />
            <span className="aq-lane-head aq-lane-head-back" aria-hidden />
            <span className="aq-lane-label">数据带回</span>

            <div className="aq-chip aq-chip-to">
              <span className="aq-chip-name">企业解析系统</span>
            </div>
          </div>
        </div>

        <div className={`aq-visual ${visualTone[state]}`}>
          <div className="aq-media-wrap">
            <figure className="aq-media">
              <img
                src={m001}
                alt="M001 占位图：设备维护人员在应用系统里查一台企业设备，原图待提供"
              />
            </figure>

            <div className="aq-anchor">
              <span className="aq-anchor-label">输入标识编码</span>
              <span className="aq-slot" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="aq-click" aria-hidden />
              <span className="aq-key">查询</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
