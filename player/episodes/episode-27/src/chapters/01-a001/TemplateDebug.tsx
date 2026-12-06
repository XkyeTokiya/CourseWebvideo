import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./TemplateDebug.css";
import m001 from "./assets/M001.png";

const states = [
  "blueprint-landed",
  "task-anchored",
  "question-dominant",
] as const;

const STATIONS = ["方法", "目标", "请求头", "请求数据", "响应"] as const;

function StationGlyph({ index }: { index: number }) {
  if (index === 0) {
    /* 方法：带起笔的向右箭头，表示请求意图 */
    return (
      <svg viewBox="0 0 80 80" className="db-glyph" aria-hidden="true">
        <path d="M12 40h48" />
        <path d="M50 28l12 12-12 12" />
        <path d="M12 26v28" />
      </svg>
    );
  }
  if (index === 1) {
    /* 目标：定位环 */
    return (
      <svg viewBox="0 0 80 80" className="db-glyph" aria-hidden="true">
        <circle cx="40" cy="40" r="24" />
        <circle cx="40" cy="40" r="10" />
        <path d="M40 8v8M40 64v8M8 40h8M64 40h8" />
      </svg>
    );
  }
  if (index === 2) {
    /* 请求头：两条头部字段 */
    return (
      <svg viewBox="0 0 80 80" className="db-glyph" aria-hidden="true">
        <path d="M16 30h48M16 50h48" />
        <circle cx="12" cy="30" r="3" />
        <circle cx="12" cy="50" r="3" />
      </svg>
    );
  }
  if (index === 3) {
    /* 请求数据：主体载荷 */
    return (
      <svg viewBox="0 0 80 80" className="db-glyph" aria-hidden="true">
        <rect x="16" y="14" width="48" height="52" rx="4" />
        <path d="M26 30h28M26 40h28M26 50h16" />
      </svg>
    );
  }
  /* 响应：返回箭头 */
  return (
    <svg viewBox="0 0 80 80" className="db-glyph" aria-hidden="true">
      <path d="M64 26H28v14" />
      <path d="M38 30L28 40l-10-10" />
      <path d="M64 40v14H28" />
    </svg>
  );
}

export default function TemplateDebug({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="db-scene scene-pad" data-state={state}>
      <header className="db-head">
        <h1 className="db-title">
          <span className="db-title-line">
            用 <em>Apifox</em> 调试
          </span>
          <span className="db-title-line">标识数据模板接口</span>
        </h1>
        <div className="db-head-rule rule" />
      </header>

      <div className="db-main">
        <section className="db-board card" aria-label="上一集请求结构与本期任务">
          <div className="db-board-bar">
            <span className="db-bar-slot">
              <span className={`db-bar-text${state === "blueprint-landed" ? " is-on" : ""}`}>
                上一集 · 请求结构
              </span>
              <span className={`db-bar-text${state !== "blueprint-landed" ? " is-on" : ""}`}>
                本期任务
              </span>
            </span>
            <span className="db-bar-stamp-slot">
              <span className={`db-bar-stamp${state === "blueprint-landed" ? " is-on" : ""}`}>
                图纸
              </span>
              <span className={`db-bar-stamp${state !== "blueprint-landed" ? " is-on" : ""}`}>
                任务
              </span>
            </span>
          </div>

          <div className="db-blueprint" aria-hidden={state !== "blueprint-landed"}>
            <div className="db-bp-track">
              <span className="db-bp-rail" aria-hidden="true" />
              {STATIONS.map((label, index) => (
                <div
                  key={label}
                  className="db-bp-station"
                  style={{ "--db-i": index } as CSSProperties}
                >
                  <span className="db-bp-drop" aria-hidden="true" />
                  <div className="db-bp-frame">
                    <span className="db-bp-index">0{index + 1}</span>
                    <span className="db-bp-glyph">
                      <StationGlyph index={index} />
                    </span>
                    <span className="db-bp-label">{label}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="db-bp-foot">
              <span>一次请求的结构</span>
            </p>
          </div>

          <div className="db-task" aria-hidden={state === "blueprint-landed"}>
            <h2 className="db-task-line">
              往标识系统里加一条<em>数据模板</em>
            </h2>

            <div className="db-route" aria-label="通过接口调用向标识系统新增一条数据模板">
              <div className="db-call">
                <span className="db-call-cap">接口调用</span>
                <span className="db-call-sub">本次动作</span>
              </div>

              <div className="db-track" aria-hidden="true">
                <span className="db-track-line" />
                <span className="db-track-dot" />
                <span className="db-track-head" />
              </div>

              <div className="db-system">
                <p className="db-system-name">标识系统</p>
                <div className="db-slot">
                  <span className="db-slot-label">数据模板</span>
                  <b className="db-slot-plus">+1</b>
                </div>
              </div>
            </div>
          </div>
        </section>

        <figure className="db-photo">
          <img src={m001} alt="调试工位上并排的显示器、笔记本与小交换机" />
          <figcaption className="db-photo-cap">
            <span>接口调试准备</span>
            <span className="db-photo-note">示意</span>
          </figcaption>
        </figure>
      </div>

      <section className="db-question" aria-label="本集核心问题" aria-hidden={state !== "question-dominant"}>
        <span className="db-q-mark" aria-hidden="true">
          ?
        </span>
        <p className="db-q-text">
          <span className="db-q-line">怎么在测试环境里把这条接口调通，</span>
          <span className="db-q-line">
            而且让这次调试<em>经得起核对</em>？
          </span>
        </p>
      </section>
    </div>
  );
}
