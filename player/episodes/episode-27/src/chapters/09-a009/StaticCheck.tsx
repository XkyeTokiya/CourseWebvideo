import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./StaticCheck.css";

const states = ["target-checked", "four-gates-checked", "send-withheld"] as const;

const GATES = [
  { name: "方法与目标", rule: "来自同一个接口条目" },
  { name: "Authorization", rule: "当前环境 · 有效 Token" },
  { name: "Content-Type", rule: "和文档一致" },
  { name: "请求体", rule: "过了 schema 这一关" },
] as const;

export default function StaticCheck({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="gt-scene scene-pad" data-state={state}>
      <header className="gt-head">
        <div className="gt-head-left">
          <h1 className="gt-title">
            发送前的<em>静态检查</em>
          </h1>
          <div className="gt-rule rule" />
        </div>

        <div className="gt-send">
          <span className="gt-send-label">发送</span>
          <span className="gt-lock" aria-hidden="true">
            <i />
          </span>
          <span className="gt-send-note">未放行</span>
        </div>
      </header>

      <div className="gt-gates">
        {GATES.map((gate, index) => (
          <section
            key={gate.name}
            className="gt-gate card"
            style={{ "--gt-i": index } as CSSProperties}
          >
            <span className="gt-gate-index">0{index + 1}</span>
            <span className="gt-box" aria-hidden="true">✓</span>
            <span className="gt-gate-name">{gate.name}</span>
            <span className="gt-gate-rule">{gate.rule}</span>
            <span className="gt-gate-state">已确认</span>
          </section>
        ))}
      </div>

      <div className="gt-hold">
        <span className="gt-hold-mark" aria-hidden="true">!</span>
        <span>四项都检查过，发送键也不自动放行</span>
      </div>

      <div className="gt-take">
        任何一项没法确认，就先回到文档，把请求留在原地，不点发送
      </div>
    </div>
  );
}
