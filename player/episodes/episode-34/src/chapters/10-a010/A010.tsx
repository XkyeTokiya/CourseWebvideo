import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010.css";

const states = ["interaction-chain", "line-to-result"] as const;

export default function A010({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const tailOn = phase >= 1;

  return (
    <div className={`fl-scene scene-pad fl-phase-${phase}`}>
      <header className="fl-head">
        <h1 className="fl-title">一条完整的识别链</h1>
      </header>

      <div className="fl-body">
        <span className="fl-track" aria-hidden>
          <span className="fl-track-pulse" />
        </span>

        <div className="fl-chain">
          <article className={`fl-node${tailOn ? " is-past" : ""}`}>
            <span className="fl-node-tag">01 起点</span>
            <p className="fl-node-title">对象携带标签</p>
            <p className="fl-node-note">标签附着在被识别对象上</p>
          </article>

          <span className="fl-arrow" aria-hidden>
            →
          </span>

          <article className="fl-node fl-node--interaction">
            <span className="fl-node-tag">02 交互</span>
            <p className="fl-node-title">读写器与标签交互</p>
            <ul className="fl-node-list">
              <li>标签返回已存数据</li>
              <li>支持写入时可按指令改写</li>
            </ul>
            <p className="fl-node-note">通过无线电讯号建立交互</p>
          </article>

          <span className="fl-arrow" aria-hidden>
            →
          </span>

          <article className={`fl-node fl-node--computer${tailOn ? " is-on" : ""}`} aria-hidden={!tailOn}>
            <span className="fl-node-tag">03 处理</span>
            <p className="fl-node-title">计算机或控制系统</p>
            <p className="fl-node-note">接住读写器送来的数据</p>
          </article>

          <span className="fl-arrow" aria-hidden>
            →
          </span>

          <article className={`fl-node fl-node--result${tailOn ? " is-on" : ""}`} aria-hidden={!tailOn}>
            <span className="fl-node-tag">04 结果</span>
            <p className="fl-node-title">识别结果</p>
            <p className="fl-node-note">单个或多个标签</p>
          </article>
        </div>
      </div>
    </div>
  );
}
