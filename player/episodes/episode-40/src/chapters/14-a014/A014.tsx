import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A014.css";
import m005 from "./assets/M005.png";

const states = ["opening-recalled", "division-recapped"] as const;
type A014State = (typeof states)[number];

const DIVISION = [
  { key: "终端", duty: "采集与控制" },
  { key: "载体", duty: "设备身份与安全能力" },
  { key: "服务平台", duty: "标识、设备、用户的注册与管理" },
  { key: "业务云", duty: "应用一侧的组织与呈现" },
  { key: "顶级节点", duty: "最上层的寻址位置" },
] as const;

export default function A014Chapter({ step }: ChapterStepProps) {
  const state: A014State = states[step] ?? states[states.length - 1]!;
  const recalled = states.indexOf(state) >= 1;

  return (
    <div className={`a14-scene scene-pad is-${state}`}>
      <header className="a14-head">
        <p className="a14-kicker">回到开场 · 收束前</p>
        <h1 className="a14-title">
          回到开场的<em>问题</em>
        </h1>
      </header>

      <div className="a14-main">
        <figure className="a14-media">
          <div className="a14-frame">
            <img
              className="a14-photo"
              src={m005}
              alt="同一台泵组设备的宽景，车间通道通向远处的机房灯光"
            />
            <span className="a14-frame-tag">场景回扣 · 通用工业现场</span>
            <span className="a14-frame-cap">设备与车间通道 · 远景平台灯光</span>
          </div>
          <figcaption className="a14-startline">
            <span className="a14-startline-tag">回到起点</span>
            <span className="a14-startline-text">
              采集只是起点，真正接住后面一连串事的，是这条<em>分层职责链</em>
            </span>
          </figcaption>
        </figure>

        <aside className={`a14-rail${recalled ? " is-on" : ""}`} aria-label="按层回顾分工">
          {recalled ? (
            <>
              <ol className="a14-division">
                {DIVISION.map((item) => (
                  <li key={item.key} className="a14-division-item">
                    <span className="a14-division-key">{item.key}</span>
                    <span className="a14-division-duty">{item.duty}</span>
                  </li>
                ))}
              </ol>
              <div className="a14-question">
                <span className="a14-question-tag">规律</span>
                <span className="a14-question-text">这些分工背后，规律是什么？</span>
              </div>
            </>
          ) : (
            <div className="a14-ghost">
              <span className="a14-ghost-tag">分工回顾</span>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
