import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/m001.png";
import "./A001Chapter.css";

const states = [
  "internal-established",
  "cross-enterprise",
  "two-ends-question",
] as const;
type A1State = (typeof states)[number];

const stateByStep: A1State[] = [
  "internal-established",
  "cross-enterprise",
  "two-ends-question",
];

export default function A001Chapter({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const cross = state !== "internal-established";
  const question = state === "two-ends-question";

  return (
    <div
      className={`a1-scene scene-pad${question ? " is-question" : ""}`}
      data-state={state}
    >
      <header className="a1-head">
        <h1 className="a1-title">顶级节点与企业节点分别负责什么</h1>
        <span className="a1-head-rule rule" aria-hidden />
      </header>

      <div className="a1-main">
        <figure className="a1-media">
          <div className="a1-media-frame card">
            <img
              src={m001}
              alt="车间里一台浅灰蓝色的贴标检测设备与操作工程师"
              draggable={false}
            />
            <figcaption className="a1-media-tag">设备现场</figcaption>
          </div>
        </figure>

        <div className={`a1-context${cross ? " is-cross" : ""}`}>
          <article className="a1-card a1-card-first card">
            <p className="a1-card-label">企业内部</p>
            <p className="a1-card-body">
              工程师在产品档案里找到这台设备，查看它的状态。
            </p>
            <p className="a1-card-note">这是企业内部的事。</p>
          </article>

          <div className="a1-path" aria-hidden>
            <span className="a1-path-line" />
            <span className="a1-tag">设备标识</span>
          </div>

          <article className="a1-card a1-card-second card">
            <p className="a1-card-label">跨企业流转</p>
            <p className="a1-card-body">
              对方凭设备标识，在更大范围的服务体系里尝试查找。
            </p>
            <p className="a1-card-note">
              能否查到、能看哪些内容，取决于实际数据和访问条件。
            </p>
          </article>
        </div>
      </div>

      <div className="a1-question" aria-hidden={!question}>
        <p className="a1-question-text">
          {"哪些能力和责任属于"}
          <span className="a1-mark">体系顶层枢纽</span>
          {"？哪些属于"}
          <span className="a1-mark a1-mark-second">企业自己这一端</span>
          {"的节点？"}
        </p>
        <p className="a1-question-sub">
          把这两端分清楚，标识解析的分层体系也就看明白了。
        </p>
      </div>
    </div>
  );
}
