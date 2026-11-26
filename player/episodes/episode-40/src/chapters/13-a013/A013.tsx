import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A013.css";

const states = ["ledger-framed", "actions-mapped", "mapping-nature-closed"] as const;
type A013State = (typeof states)[number];

const ROWS = [
  { action: "接入核验", note: "设备接入时的身份核验", targets: ["安全认证服务"] },
  { action: "注册", note: "注册的动作", targets: ["标识注册能力"] },
  {
    action: "上报",
    note: "身份与解析支撑 → 应用侧使用",
    targets: ["标识服务平台", "业务云平台"],
  },
  {
    action: "查询",
    note: "身份与解析支撑 → 应用侧使用",
    targets: ["标识服务平台", "业务云平台"],
  },
] as const;

export default function A013Chapter({ step }: ChapterStepProps) {
  const state: A013State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const mapped = stateIndex >= 1;
  const closed = stateIndex >= 2;

  return (
    <div className={`a13-scene scene-pad is-${state}`}>
      <header className="a13-head">
        <p className="a13-kicker">已有动作 · 职责层</p>
        <h1 className="a13-title">
          已有动作<em>落在哪一层</em>
        </h1>
      </header>

      <div className="a13-main">
        <div className="a13-ribbon">
          <span className="a13-ribbon-tag">共同条件</span>
          <span className="a13-ribbon-text">把已有动作对应到职责层</span>
          <span className="a13-ribbon-arrow" aria-hidden>
            →
          </span>
          <span className="a13-ribbon-note">认证 · 注册 · 上报 · 查询</span>
        </div>

        <div className="a13-table">
          <div className="a13-table-head">
            <span>已有动作</span>
            <span>落在哪里</span>
            <span className={`a13-boundary-col${closed ? " is-on" : ""}`}>映射性质</span>
          </div>

          {ROWS.map((row, i) => (
            <div
              key={row.action}
              className={`a13-row${mapped ? " is-on" : ""}`}
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <div className="a13-action">
                <span className="a13-action-name">{row.action}</span>
                <span className="a13-action-note">{row.note}</span>
              </div>
              <div className="a13-targets">
                {mapped ? (
                  row.targets.map((target) => (
                    <span key={target} className="a13-target">
                      {target}
                    </span>
                  ))
                ) : (
                  <span className="a13-target-ghost">职责层 · 待定位</span>
                )}
              </div>
              <div className="a13-boundary-cell" aria-hidden={!closed} />
            </div>
          ))}

          <div className={`a13-boundary${closed ? " is-on" : ""}`}>
            <span className="a13-boundary-tag">这是映射</span>
            <p className="a13-boundary-text">
              不是重新设计<em>接口的先后顺序</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
