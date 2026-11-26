import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A012.css";
import m004 from "./assets/M004.png";

const states = ["question-set", "capability-set-assembled", "capability-set-judged"] as const;
type A012State = (typeof states)[number];

const CAPABILITIES = [
  "标识注册",
  "标识管理",
  "设备管理",
  "用户管理",
  "权限管理",
  "元数据管理",
  "统计分析",
  "数据托管",
] as const;

export default function A012Chapter({ step }: ChapterStepProps) {
  const state: A012State = states[step] ?? states[states.length - 1]!;
  const stateIndex = states.indexOf(state);
  const chipsOn = stateIndex >= 1;
  const judged = stateIndex >= 2;

  return (
    <div className={`a12-scene scene-pad is-${state}`}>
      <header className="a12-head">
        <p className="a12-kicker">标识服务平台 · 能力</p>
        <h1 className="a12-title">
          八项能力<em>不是八个孤岛</em>
        </h1>
      </header>

      <div className="a12-main">
        <figure className="a12-media">
          <div className="a12-frame">
            <img
              className="a12-photo"
              src={m004}
              alt="平台服务侧的通用工作场景示意（占位图，待替换）"
            />
            <span className="a12-frame-tag">平台服务侧</span>
            <span className="a12-frame-cap">场景示意 · 占位图待替换</span>
          </div>
          <figcaption className="a12-question">
            <span className="a12-question-tag">问题</span>
            <span className="a12-question-text">标识服务平台本身管哪些事？</span>
          </figcaption>
        </figure>

        <section className="a12-rail" aria-label="标识服务平台的八项能力">
          <div className="a12-grid">
            {CAPABILITIES.map((capability, i) => (
              <span
                key={capability}
                className={`a12-chip${chipsOn ? " is-on" : ""}`}
                style={{ "--a12-i": String(i) } as CSSProperties}
              >
                {chipsOn ? capability : ""}
              </span>
            ))}
          </div>

          <div className={`a12-judgment${judged ? " is-on" : ""}`}>
            <span className="a12-judgment-kicker">判断</span>
            <p className="a12-judgment-text">
              不是八个互不相干的产品，而是围绕
              <em>身份、设备、用户和数据服务</em>的一组能力
            </p>
            <div className="a12-groups">
              {["身份", "设备", "用户", "数据服务"].map((group) => (
                <span key={group} className="a12-group">
                  {group}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
