import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A002.css";

const STATE_BY_STEP = [
  "carrier-and-controls",
  "self-protection-duty",
  "external-identity-duty",
  "boundary-defined",
] as const;
type A2State = (typeof STATE_BY_STEP)[number];

const CARRIERS = [
  { idx: "01", name: "主机" },
  { idx: "02", name: "存储" },
  { idx: "03", name: "云" },
] as const;

const CONTROLS = ["身份认证与访问控制", "防病毒"] as const;

export default function A002({ step }: ChapterStepProps) {
  const state: A2State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const dutyOneVisible = state !== "carrier-and-controls";
  const dutyTwoVisible = state === "external-identity-duty" || state === "boundary-defined";
  const boundaryVisible = state === "boundary-defined";

  return (
    <div
      className={`ir-scene scene-pad${dutyOneVisible ? " is-duty1" : ""}${
        dutyTwoVisible ? " is-duty2" : ""
      }${boundaryVisible ? " is-boundary" : ""}`}
    >
      <header className="ir-head">
        <p className="ir-layer">
          <span className="ir-layer-num hero-num">01</span>
          基础设施层
        </p>
        <h2 className="ir-title">承载与身份权限</h2>
        <span className="ir-head-rule" aria-hidden />
      </header>

      <div className="ir-main">
        <figure className="ir-media">
          <div className="ir-frame">
            <img
              className="ir-photo"
              src={m002}
              alt="匿名数据中心与门禁核验现场的占位图，正式配图待提供"
            />
            <span className="ir-frame-tag">M002 · 基础设施现场占位图</span>
            <span className="ir-frame-flag">正式配图待提供</span>
            <span className="ir-frame-cap">承载节点服务的现场</span>
          </div>
        </figure>

        <div className="ir-rail">
          <section className="ir-base">
            <div className="ir-base-head">
              <span className="ir-base-index">A</span>
              <p className="ir-base-label">承载对象</p>
            </div>
            <div className="ir-carriers">
              {CARRIERS.map((carrier, index) => (
                <div
                  className="ir-carrier"
                  key={carrier.idx}
                  style={{ "--ir-i": String(index) } as CSSProperties}
                >
                  <span className="ir-carrier-idx">{carrier.idx}</span>
                  <span className="ir-carrier-name">{carrier.name}</span>
                </div>
              ))}
            </div>
            <div className="ir-controls">
              <p className="ir-controls-label">这一层需要的控制</p>
              <div className="ir-control-tags">
                {CONTROLS.map((control) => (
                  <span className="ir-control-tag" key={control}>
                    {control}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="ir-duty is-one">
            <span className="ir-duty-idx">责任 01</span>
            <p className="ir-duty-title">保护承载节点服务的基础设施本身</p>
          </section>

          <section className="ir-duty is-two">
            <span className="ir-duty-idx">责任 02</span>
            <p className="ir-duty-title">为企业节点与查询客户端</p>
            <p className="ir-duty-detail">身份认证 · 访问控制 · 权限管理</p>
          </section>

          <div className="ir-boundary">
            <span className="ir-boundary-label">基础设施边界</span>
            <p className="ir-boundary-text">
              谁能接进来 <i>·</i> 接进来以后能访问什么
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
