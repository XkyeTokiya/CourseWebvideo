import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ScaleLayers.css";
import m002 from "./assets/M002.png";

const STATE_BY_STEP = ["media-anchored", "flow-layered", "chain-linked", "value-and-support"] as const;
type ScaleState = (typeof STATE_BY_STEP)[number];

const FLOW = ["生产", "加工", "运输", "检测", "服务", "回收"] as const;
const DIRECTIONS = [
  "消费品质量追溯",
  "数字医疗",
  "绿色低碳",
  "安全生产",
  "城市治理",
  "产业集群",
] as const;
const SUPPORT = ["基础设施", "技术产品", "数据流通", "安全保障"] as const;

const RAIL_ITEMS = [
  {
    no: "01",
    title: "服务可用 → 业务贯通",
    desc: "标识进入生产、加工、运输、检测、服务、回收等环节，同一个身份沿流程持续发挥作用。",
  },
  {
    no: "02",
    title: "企业接入 → 产业链协同",
    desc: "关键企业带动上下游接入，让设计、生产、物流、服务围绕同一个标识衔接。",
  },
  {
    no: "03",
    title: "调用规模 → 应用价值",
    desc: "不能只看调用规模，还要看应用能不能持续产生价值。",
  },
] as const;

export default function ScaleLayers({ step }: ChapterStepProps) {
  const state: ScaleState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;
  const activeCount = Math.min(STATE_BY_STEP.indexOf(state), 3);

  return (
    <div className="sl-scene scene-pad" data-state={state}>
      <header className="sl-head">
        <h1 className="sl-title">规模应用的三层变化</h1>
      </header>

      <div className="sl-main">
        <figure className="sl-media card">
          <div className="sl-photo">
            <img src={m002} alt="生产与物流环节协同现场占位图（M002，现场照片待提供）" />
            <span className="sl-ph-tag">现场图占位 · 待提供</span>
          </div>
          <figcaption className="sl-cap">
            <p className="sl-cap-main">生产与物流环节协同现场</p>
            <p className="sl-cap-note">三层递进的现场环境锚点</p>
          </figcaption>
        </figure>

        <div className="sl-rail">
          {RAIL_ITEMS.map((item, index) => {
            const on = index < activeCount;
            return (
              <article
                className="sl-item card"
                key={item.no}
                data-on={on}
                data-current={on && index === activeCount - 1}
                style={{ "--sl-i": String(index) } as CSSProperties}
              >
                <header className="sl-item-head">
                  <span className="sl-no">{item.no}</span>
                  <p className="sl-item-title">{item.title}</p>
                </header>
                <p className="sl-item-desc">{item.desc}</p>

                {index === 0 && (
                  <div className="sl-flow">
                    {FLOW.map((word, flowIndex) => (
                      <span className="sl-flow-step" key={word}>
                        {word}
                        {flowIndex < FLOW.length - 1 && (
                          <i className="sl-flow-arrow" aria-hidden>
                            →
                          </i>
                        )}
                      </span>
                    ))}
                  </div>
                )}

                {index === 1 && (
                  <div className="sl-chain">
                    <span className="sl-chain-node">上游</span>
                    <span className="sl-chain-link" aria-hidden />
                    <span className="sl-chain-node is-core">关键企业</span>
                    <span className="sl-chain-link" aria-hidden />
                    <span className="sl-chain-node">下游</span>
                    <span className="sl-chain-tag">同一标识衔接</span>
                  </div>
                )}

                {index === 2 && (
                  <div className="sl-directions">
                    {DIRECTIONS.map((direction) => (
                      <span className="sl-direction" key={direction}>
                        {direction}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}

          <div className="sl-support" aria-hidden={state !== "value-and-support"}>
            <span className="sl-support-label">支撑持续增强</span>
            <span className="sl-support-items">
              {SUPPORT.map((item) => (
                <span className="sl-support-item" key={item}>
                  {item}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
