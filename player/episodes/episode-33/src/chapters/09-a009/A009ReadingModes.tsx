import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A009ReadingModes.css";

const states = ["reading-modes", "association-uncertain"] as const;
type State = (typeof states)[number];

const NOTES = [
  {
    id: "acquire",
    no: "01",
    step: "设备获取",
    title: "设备获取可见码面",
    text: "两类码都需要识读设备获取可见的码面信息。",
  },
  {
    id: "single",
    no: "02",
    step: "逐件扫描",
    title: "很多工位逐件扫描",
    text: "常见做法是一件一件对准读取。",
  },
  {
    id: "multi",
    no: "03",
    step: "配置后多码",
    title: "配置后一次捕获多个",
    text: "部分设备经配置，可在一次扫描中捕获多个可见条码。",
  },
] as const;

function AcquireIcon() {
  return (
    <svg viewBox="0 0 88 88" className="a9-icon" aria-hidden>
      <rect className="a9-icon-body" x="8" y="29" width="28" height="30" />
      <path className="a9-icon-detail" d="M16 39h12M16 47h8" />
      <path className="a9-icon-beam" d="M40 35L56 24M40 44h18M40 53L56 64" />
      <rect className="a9-icon-tag" x="56" y="18" width="26" height="52" />
      <path className="a9-icon-bars" d="M63 28v32M69 28v32M75 28v32" />
      <circle className="a9-icon-dot" cx="44" cy="44" r="3.4" />
    </svg>
  );
}

function SingleIcon() {
  return (
    <svg viewBox="0 0 88 88" className="a9-icon" aria-hidden>
      <rect className="a9-icon-body" x="10" y="26" width="26" height="32" />
      <path className="a9-icon-beam" d="M40 40l22-12M40 48h22M40 56l22 12" />
      <rect className="a9-icon-tag" x="62" y="28" width="16" height="34" />
      <path className="a9-icon-bars" d="M67 35v20M72 35v20" />
      <circle className="a9-icon-dot" cx="46" cy="48" r="3.4" />
      <path className="a9-icon-detail" d="M14 68h22" />
      <path className="a9-icon-arrow" d="M56 72l10 0m-5-4 5 4-5 4" />
    </svg>
  );
}

function MultiIcon() {
  return (
    <svg viewBox="0 0 88 88" className="a9-icon" aria-hidden>
      <rect className="a9-icon-body" x="6" y="32" width="24" height="26" />
      <path className="a9-icon-beam" d="M34 38L52 16M34 45l20 0M34 52L52 72" />
      <rect className="a9-icon-tag" x="52" y="8" width="17" height="18" />
      <rect className="a9-icon-tag" x="52" y="36" width="17" height="18" />
      <rect className="a9-icon-tag" x="52" y="64" width="17" height="18" />
      <circle className="a9-icon-dot" cx="40" cy="45" r="3.4" />
    </svg>
  );
}

const NOTE_ICONS = {
  acquire: AcquireIcon,
  single: SingleIcon,
  multi: MultiIcon,
} as const;

export default function A009ReadingModes({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const riskOn = state === "association-uncertain";

  return (
    <div className="a9-scene scene-pad">
      <header className="a9-head">
        <div className="a9-head-main">
          <p className="a9-kicker">识读环节 · 设备获取可见码面</p>
          <h1 className="a9-title">
            识读动作：<em>设备对准码面</em>
          </h1>
        </div>
        <span className="a9-head-rule" aria-hidden />
      </header>

      <div className="a9-main">
        <figure className="a9-media card">
          <img className="a9-media-img" src={m003} alt="M003 占位图：逐件扫码的现场语境" />
          <span className="a9-media-corner a9-media-corner--tl" aria-hidden />
          <span className="a9-media-corner a9-media-corner--br" aria-hidden />
          <figcaption className="a9-media-caption">
            <span className="a9-media-badge">M003 · 占位图</span>
            <span className="a9-media-note">逐件扫码 · 现场语境</span>
          </figcaption>
        </figure>

        <section className="a9-notes card">
          <div className="a9-notes-head">
            <span className="a9-notes-label">读数注记 · 按阅读顺序</span>
            <span className="a9-notes-en">READING NOTES</span>
          </div>

          <ol className="a9-order">
            {NOTES.map((note, i) => {
              const Icon = NOTE_ICONS[note.id];
              return (
                <li
                  key={note.id}
                  className="a9-note"
                  style={{ "--a9-i": String(i) } as CSSProperties}
                >
                  <span className="a9-note-icon">
                    <Icon />
                  </span>
                  <div className="a9-note-copy">
                    <div className="a9-note-meta">
                      <span className="a9-note-no">{note.no}</span>
                      <span className="a9-note-step">{note.step}</span>
                    </div>
                    <h2 className="a9-note-title">{note.title}</h2>
                    <p className="a9-note-text">{note.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      <section className={`a9-risk${riskOn ? " is-on" : ""}`}>
        <div className="a9-risk-ghost" aria-hidden>
          <span className="a9-risk-ghost-tag">关联提示</span>
          <span className="a9-risk-ghost-line" />
        </div>

        <div className="a9-risk-fill" aria-hidden={!riskOn}>
          <div className="a9-risk-copy">
            <span className="a9-risk-tag">关联提示</span>
            <p className="a9-risk-title">
              多码捕获，<em>不自动等于</em>对象对应。
            </p>
            <p className="a9-risk-text">
              多个码可能属于同一件物品，也可能对应不同物品；能否准确关联到对象，仍要看
              <strong>现场布置</strong>和<strong>系统处理</strong>。
            </p>
          </div>

          <div className="a9-risk-demo" aria-hidden>
            <div className="a9-risk-codes">
              <span className="a9-code-tile">
                <i />
                <i />
                <i />
              </span>
              <span className="a9-code-tile">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="a9-risk-branchwrap">
              <svg className="a9-risk-branch" viewBox="0 0 64 120" aria-hidden>
                <path
                  pathLength={1}
                  d="M4 60H22M22 60C36 60 34 24 56 24M22 60C36 60 34 96 56 96"
                />
              </svg>
              <span className="a9-risk-q">?</span>
            </div>
            <div className="a9-risk-targets">
              <span className="a9-target-box">同一件物品</span>
              <span className="a9-target-box">不同物品</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
