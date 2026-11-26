import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A005.css";

const STATE_BY_STEP = [
  "flow-not-finished",
  "auth-timing-variants",
  "duties-divided",
] as const;
type A005State = (typeof STATE_BY_STEP)[number];

const VARIANTS = [
  {
    title: "每次上报前重新认证",
    note: "一次性认证，逐次确认",
  },
  {
    title: "有效会话内多次上报",
    note: "已认证会话内复用",
  },
] as const;

export default function A005({ step }: ChapterStepProps) {
  const state: A005State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const showVariants = state !== "flow-not-finished";
  const showDuty = state === "duties-divided";

  return (
    <div
      className={`a5-scene scene-pad${showVariants ? " is-variants" : ""}${showDuty ? " is-duty" : ""}`}
    >
      <header className="a5-head">
        <div className="a5-title-block">
          <p className="a5-kicker">
            <span className="a5-kicker-mark" aria-hidden />
            注册完成之后 · 数据上报
          </p>
          <h1 className="a5-title">注册之后的认证</h1>
        </div>
        <div className="a5-head-mark">
          <span className="a5-head-dot" aria-hidden />
          <span>数据上报 · 认证 · 安全传输</span>
        </div>
      </header>

      <div className="a5-main">
        <figure className="a5-media">
          <div className="a5-media-card card">
            <div className="a5-media-frame">
              <img src={m002} alt="工业现场数据上报与平台侧观察的占位图" />
              <span className="a5-media-tag">M002 · 占位图</span>
              <span className="a5-media-pending">正式 AI 配图待提供</span>
            </div>
            <div className="a5-process" aria-label="注册完成之后数据上报仍在继续">
              <div className="a5-process-node is-done">
                <span className="a5-process-dot" aria-hidden />
                <span>注册完成</span>
              </div>
              <span className="a5-process-line" aria-hidden />
              <div className="a5-process-node is-next">
                <span className="a5-process-dot" aria-hidden />
                <span>数据上报</span>
              </div>
              <span className="a5-process-tag">流程未结束</span>
            </div>
          </div>
        </figure>

        <aside className="a5-rail" aria-label="注册之后的认证与职责">
          <span className="a5-rail-line" aria-hidden />
          <section className="a5-insight is-first">
            <span className="a5-rail-dot" aria-hidden />
            <p className="a5-insight-kicker">注册之后</p>
            <h2 className="a5-insight-title">注册完成并不等于流程收工</h2>
            <p className="a5-insight-body">
              载体开始采集数据后，上报过程仍需相应的身份认证和安全传输机制。
            </p>
          </section>

          <section className="a5-insight is-second" aria-hidden={!showVariants}>
            <span className="a5-rail-dot" aria-hidden />
            <p className="a5-insight-kicker">方案差异</p>
            <h2 className="a5-insight-title">认证时机看方案</h2>
            <div className="a5-variants">
              {VARIANTS.map((v, i) => (
                <div key={v.title} className="a5-variant" style={{ "--a5-i": String(i) } as CSSProperties}>
                  <strong>{v.title}</strong>
                  <span>{v.note}</span>
                </div>
              ))}
            </div>
            <p className="a5-insight-note">认证时机和传输路径要看实际设计</p>
          </section>

          <section className="a5-insight is-third" aria-hidden={!showDuty}>
            <span className="a5-rail-dot" aria-hidden />
            <p className="a5-insight-kicker">职责分界</p>
            <h2 className="a5-insight-title">注册建立标识，认证保护通信</h2>
            <div className="a5-duty">
              <div className="a5-duty-plate is-process">
                <span className="a5-duty-kicker">注册</span>
                <strong>标识如何建立</strong>
              </div>
              <div className="a5-duty-plate is-warning">
                <span className="a5-duty-kicker">认证与安全传输</span>
                <strong>保护后续通信</strong>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
