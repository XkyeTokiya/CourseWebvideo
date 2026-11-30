import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ToolPosition.css";

const states = [
  "platform-defined",
  "tool-role",
  "boundary-notes",
  "boundary-notes",
] as const;

export default function ToolPosition({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="tl-scene scene-pad" data-state={state}>
      <header className="tl-head">
        <h1 className="tl-title">工具的定位</h1>
        <div className="tl-rule rule" />
      </header>

      <div className="tl-main">
        <div className="tl-left">
          <section className="tl-def card">
            <p className="tl-kicker">接口协作平台</p>
            <p className="tl-def-line">
              Apifox 是接口协作平台：<b>文档</b>、<b>调试</b>、<b>模拟</b>、<b>自动化测试</b>集为一体
            </p>
            <p className="tl-def-foot">四种能力放在同一处</p>
          </section>

          <span className="tl-join" aria-hidden="true" />

          <section className="tl-role card">
            <p className="tl-kicker">在本集里</p>
            <div className="tl-role-row">
              <span className="tl-role-word">工具</span>
              <span className="tl-role-line">
                承载文档 <i>·</i> 组织请求
              </span>
            </div>
          </section>
        </div>

        <aside className="tl-notes">
          <section className="tl-node">
            <div className="tl-node-glyph" aria-hidden="true">
              <span className="tl-node-box" />
              <span className="tl-node-slash" />
            </div>
            <p className="tl-node-text">
              不是标识系统的<strong>节点服务</strong>
            </p>
          </section>

          <section className="tl-boundary">
            <p className="tl-boundary-kicker">不替我们判断</p>
            <p className="tl-boundary-line">
              它不会替我们判断接口<strong>版本</strong>、<strong>字段</strong>有没有、<strong>业务结果</strong>成没成
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
