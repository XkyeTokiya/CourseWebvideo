import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A011.css";

const states = ["channel-anchored", "tags-associated", "scope-closed"] as const;
type A011State = (typeof states)[number];

const CONSIDERATIONS = ["消息传输", "可信接入", "控制回路"] as const;

export default function A011Chapter({ step }: ChapterStepProps) {
  const state: A011State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const tagsOn = stateIndex >= 1;
  const scopeOn = stateIndex >= 2;

  return (
    <div className={`a11-scene scene-pad is-${state}`}>
      <header className="a11-head">
        <p className="a11-kicker">跨层协作 · 通道</p>
        <h1 className="a11-title">
          跨层协作的<em>通道</em>
        </h1>
      </header>

      <div className="a11-main">
        <div className="a11-layer is-top">
          <span className="a11-layer-tag">上层</span>
          <span className="a11-layer-name">服务一侧</span>
          <span className="a11-layer-note">数据和请求的去处</span>
        </div>

        <div className={`a11-channel${tagsOn ? " has-tags" : ""}`}>
          <span className="a11-channel-name">通信</span>
          <span className="a11-channel-note">层与层之间的来往，靠通信来完成</span>
          <span className="a11-channel-flow" aria-hidden>
            <span className="a11-flow is-up">↑ 数据</span>
            <span className="a11-flow is-down">↓ 控制</span>
          </span>
          <div className={`a11-tags${tagsOn ? " is-on" : ""}`}>
            <span className="a11-tag">MQTT</span>
            <span className="a11-tag">CoAP</span>
            <span className="a11-tags-note">教材图示标签</span>
          </div>
        </div>

        <div className="a11-layer is-bottom">
          <span className="a11-layer-tag">下层</span>
          <span className="a11-layer-name">终端与现场</span>
          <span className="a11-layer-note">数据和控制信息在层间流动</span>
        </div>
      </div>

      <div className={`a11-scope${scopeOn ? " is-on" : ""}`} aria-hidden={!scopeOn}>
        <span className="a11-scope-tag">通信不止一条线</span>
        <span className="a11-scope-note">同时要兼顾：</span>
        <div className="a11-scope-chips">
          {CONSIDERATIONS.map((item) => (
            <span key={item} className="a11-scope-chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
