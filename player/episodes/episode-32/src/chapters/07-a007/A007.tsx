import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";

const STATE_BY_STEP = [
  "two-faces-aligned",
  "support-aligned",
  "missing-link-tested",
] as const;

type A007State = (typeof STATE_BY_STEP)[number];

const STEPS = ["编码", "注册", "请求", "解析", "返回"] as const;

const SUPPORTS = [
  { name: "标识编码", span: 2 },
  { name: "解析系统", span: 2 },
  { name: "标识数据", span: 1 },
] as const;

export default function A007({ step }: ChapterStepProps) {
  const state: A007State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const aligned = state !== "two-faces-aligned";
  const tested = state === "missing-link-tested";

  return (
    <div className={`a7-scene scene-pad a7-${state}`}>
      <header className="a7-head">
        <p className="a7-eyebrow">五步 × 三要素</p>
        <h1 className="a7-title">同一个机制的两个面</h1>
        <p className="a7-exact">
          五步和三样要素不是两套分开的东西，而是同一套机制的两个面：五步刻画业务一步步向前推进的路径，三样要素刻画支撑这条路径的组成
        </p>
      </header>

      <div className="a7-diagram">
        <span className="a7-layer-label is-path">路径</span>
        <div className="a7-path">
          <span className="a7-rail-line" aria-hidden />
          {STEPS.map((name, i) => (
            <div
              className="a7-node"
              key={name}
              style={{ "--a7-i": String(i) } as CSSProperties}
            >
              <span className="a7-node-num hero-num">{`0${i + 1}`}</span>
              <span className="a7-node-name">{name}</span>
              <span className="a7-miss">缺</span>
            </div>
          ))}
        </div>

        <span className="a7-layer-label is-support">支撑</span>
        <div className="a7-supports">
          {SUPPORTS.map((item) => (
            <div
              className={`a7-beam${aligned ? " is-on" : ""}`}
              key={item.name}
              style={{ gridColumn: `span ${item.span}` }}
            >
              <span className="a7-beam-name">{item.name}</span>
            </div>
          ))}
        </div>

        <span className="a7-drop" aria-hidden />
      </div>

      <div className={`a7-band${aligned ? " is-on" : ""}${tested ? " is-final" : ""}`}>
        <span className="a7-band-tag">必要条件</span>
        <p className="a7-band-condition">
          环节接上是必要条件，实际结果还取决于数据是否可用和访问规则
        </p>
        <p className="a7-band-judgment">缺少任何一环就无法完成相应流程</p>
      </div>
    </div>
  );
}
