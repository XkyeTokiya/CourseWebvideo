import { Fragment } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A014.css";

const states = [
  "first-step-established",
  "path-completed",
  "fit-reason-assembled",
  "reverse-boundary-drawn",
] as const;

const STEPS = [
  {
    no: "01",
    title: "是否需要主动联网",
    points: ["设备本身要不要持续在线", "能不能主动发起连接"],
    note: "起点",
  },
  {
    no: "02",
    title: "采集什么 · 多快采",
    points: ["需要哪些数据", "采集频率跟不跟得上业务"],
    note: "数据",
  },
  {
    no: "03",
    title: "有没有远程动作",
    points: ["监控、调节、检定", "或资产管理，是否需要远程完成"],
    note: "动作",
  },
] as const;

function LinkGlyph() {
  return (
    <svg className="sp-step-svg" viewBox="0 0 120 76" aria-hidden>
      <rect x="10" y="30" width="34" height="26" rx="3" className="sp-struct" />
      <rect x="76" y="14" width="34" height="22" rx="3" className="sp-struct" />
      <rect x="76" y="48" width="34" height="22" rx="3" className="sp-struct" />
      <path d="M44 43 H58" className="sp-soft" />
      <path d="M58 43 C68 43 66 25 76 25" className="sp-accent-stroke sp-draw" pathLength={1} />
      <path d="M58 43 C68 43 66 59 76 59" className="sp-accent-stroke sp-draw" pathLength={1} />
      <circle cx="48" cy="43" r="4" className="sp-accent-fill" />
    </svg>
  );
}

function DataGlyph() {
  return (
    <svg className="sp-step-svg" viewBox="0 0 120 76" aria-hidden>
      <rect x="14" y="20" width="50" height="36" rx="3" className="sp-struct" />
      <path d="M22 46 L32 36 L40 42 L50 28 L58 38" className="sp-accent-stroke sp-draw" pathLength={1} />
      <path d="M84 22 V54" className="sp-soft" />
      <circle cx="84" cy="18" r="5" className="sp-accent-fill" />
      <path d="M96 30 V50 M108 38 V46" className="sp-accent-stroke" />
      <line x1="66" y1="62" x2="112" y2="62" className="sp-soft" />
    </svg>
  );
}

function RemoteGlyph() {
  return (
    <svg className="sp-step-svg" viewBox="0 0 120 76" aria-hidden>
      <rect x="30" y="44" width="60" height="20" rx="3" className="sp-struct" />
      <circle cx="60" cy="24" r="10" className="sp-accent-stroke" />
      <path d="M60 34 V44" className="sp-soft" />
      <path d="M20 24 C30 10 90 10 100 24" className="sp-dash" />
      <path d="M28 24 C36 16 84 16 92 24" className="sp-dash" />
      <path d="M94 18 L100 24 L92 30" className="sp-accent-stroke" />
      <line x1="18" y1="68" x2="102" y2="68" className="sp-soft" />
    </svg>
  );
}

const GLYPHS = [LinkGlyph, DataGlyph, RemoteGlyph];

export default function A014({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const pathOn = step >= 1;
  const fitOn = step >= 2;
  const reversed = step >= 3;

  return (
    <div className="sp-scene scene-pad" data-state={state}>
      <header className="sp-head">
        <h1 className="sp-title">三步判断：从联网到远程动作</h1>
        <div className="sp-head-callback">
          <span className="sp-callback-label">回到开场</span>
          <span className="sp-callback-question">主动标识到底适合什么样的场景？</span>
        </div>
      </header>

      <div className="sp-path">
        {STEPS.map((item, index) => {
          const active = index === 0 || pathOn;
          const Glyph = GLYPHS[index];
          return (
            <Fragment key={item.no}>
              <article className={`sp-step${active ? " is-on" : ""}`}>
                <div className="sp-step-head">
                  <span className="sp-step-no">{item.no}</span>
                  <span className="sp-step-note">{item.note}</span>
                </div>
                <div className="sp-step-ghost" aria-hidden>
                  <em>待确认</em>
                </div>
                <div className="sp-step-body">
                  <h2 className="sp-step-title">{item.title}</h2>
                  <ul className="sp-step-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Glyph />
                </div>
              </article>
              {index < STEPS.length - 1 ? (
                <span className={`sp-path-arrow${pathOn ? " is-on" : ""}`} aria-hidden>
                  <svg viewBox="0 0 48 16">
                    <path d="M0 8 H32" pathLength={1} className="sp-arrow-line" />
                    <path d="M30 1 L46 8 L30 15 Z" className="sp-arrow-head" />
                  </svg>
                </span>
              ) : null}
            </Fragment>
          );
        })}
      </div>

      <div className={`sp-fit${fitOn ? " is-on" : ""}`}>
        <span className="sp-fit-label">适配理由</span>
        <span className="sp-ghost" aria-hidden>
          ？
        </span>
        <p className="sp-fit-line">
          三步都能在
          <em>业务需求</em>
          里找到依据
        </p>
        <p className="sp-fit-sub">顺序可以走，但不能跳过任何一步</p>
      </div>

      <div className={`sp-reverse${reversed ? " is-on" : ""}`}>
        <span className="sp-reverse-ghost" aria-hidden>
          反向边界 · 待补充
        </span>
        <span className="sp-reverse-label">反向边界</span>
        <p className="sp-reverse-line">
          只需要
          <b>一次性 · 近距离</b>
          读取
          <span className="sp-reverse-sep" aria-hidden>
            →
          </span>
          <em>不因为行业名，硬换主动载体</em>
        </p>
      </div>
    </div>
  );
}
