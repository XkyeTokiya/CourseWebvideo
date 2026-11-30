import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./CapabilityPhase.css";

const STATE_BY_STEP = ["anchor-established", "direction-shown", "continuity-drawn"] as const;
type CapabilityState = (typeof STATE_BY_STEP)[number];

const STAGES = [
  { name: "起步建设", tone: "past" },
  { name: "能力增强", tone: "now" },
  { name: "行业推广", tone: "now" },
] as const;

export default function CapabilityPhase({ step }: ChapterStepProps) {
  const state: CapabilityState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;

  return (
    <div className="cp-scene scene-pad" data-state={state}>
      <div className="cp-top">
        <header className="cp-head">
          <h1 className="cp-title">2021—2023：能力增强</h1>
        </header>

        <section className="cp-band card">
          <div className="cp-band-main">
            <p className="cp-kicker">
              <span className="cp-square" aria-hidden />
              阶段政策锚点
            </p>
            <p className="cp-band-title">《工业互联网创新发展行动计划（2021—2023 年）》</p>
          </div>
          <p className="cp-band-meta">通知文号：工信部信管〔2020〕197 号</p>
        </section>

        <div className="cp-cards">
          <article className="cp-card card">
            <div className="cp-card-body">
              <p className="cp-kicker">
                <span className="cp-square" aria-hidden />
                阶段方向
              </p>
              <p className="cp-card-title">能力增强</p>
              <p className="cp-card-desc">标识解析服务能力继续扩展。</p>
              <span className="cp-card-track" aria-hidden>
                <i className="cp-card-dot" />
              </span>
            </div>
          </article>

          <article className="cp-card card">
            <div className="cp-card-body">
              <p className="cp-kicker">
                <span className="cp-square" aria-hidden />
                阶段方向
              </p>
              <p className="cp-card-title">行业推广</p>
              <p className="cp-card-desc">工业互联网向更多行业渗透。</p>
              <span className="cp-card-track" aria-hidden>
                <i className="cp-card-dot" />
              </span>
            </div>
          </article>
        </div>
      </div>

      <div className="cp-flow" aria-hidden={state !== "continuity-drawn"}>
        <p className="cp-flow-label">阶段连续性</p>
        <div className="cp-nodes">
          {STAGES.map((stage, index) => (
            <div className="cp-node-group" key={stage.name}>
              <div
                className="cp-node"
                data-tone={stage.tone}
                style={{ "--cp-i": String(index) } as CSSProperties}
              >
                {stage.name}
              </div>
              {index < STAGES.length - 1 && (
                <span className="cp-link" aria-hidden>
                  <i className="cp-link-dot" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
