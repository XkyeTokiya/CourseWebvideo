import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A005Chapter.css";

const states = ["collaboration-forms", "applicability-anchored", "synergy-required"] as const;

const FORMS = [
  "多家企业或机构组建联合体，一起来建",
  "行业协会这类有公信力的第三方机构，也可以牵头组织",
] as const;

const FITS = [
  "行业集中度比较低",
  "找不出明显的龙头",
  "没有能承担责任的单一牵头者",
] as const;

export default function A005Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stepIndex = states.indexOf(state);
  const hasFit = stepIndex >= 1;
  const hasSynergy = stepIndex >= 2;

  return (
    <div className="a5-scene scene-pad" data-state={state}>
      <header className="a5-anchor">
        <span className="a5-anchor-mark dot-accent" aria-hidden />
        <span className="a5-anchor-title">建设模式 · 多企业协作</span>
        <span className="a5-anchor-rule" aria-hidden />
        <span className="a5-anchor-meta">另一种模式</span>
      </header>

      <div className="a5-head">
        <p className="a5-kicker">另一种建设模式</p>
        <h2 className="a5-title">多企业协作共建</h2>
        <p className="a5-sub">联合体与公信力第三方</p>
      </div>

      <div className="a5-main">
        <figure className="a5-media">
          <div className="a5-photo-frame">
            <img className="a5-photo" src={m003} alt="多方协作场景占位图" />
            <span className="a5-photo-flag">占位图</span>
          </div>
          <figcaption className="a5-media-cap">
            多方协作情境 · M003 占位图 · 原图待提供
          </figcaption>
        </figure>

        <section className="a5-rail">
          <div className={`a5-block a5-forms${stepIndex === 0 ? " is-on" : ""}`}>
            <span className="a5-tag">怎么建</span>
            {FORMS.map((form, index) => (
              <div
                key={form}
                className="a5-form"
                style={{ "--a5-i": String(index) } as CSSProperties}
              >
                <span className="a5-form-mark" aria-hidden />
                <p>{form}</p>
              </div>
            ))}
          </div>

          <div className={`a5-block a5-fit${hasFit ? " is-on" : ""}`} aria-hidden={!hasFit}>
            <span className="a5-tag a5-tag-mute">适用什么情况</span>
            <div className="a5-fit-rows">
              {FITS.map((fit) => (
                <p key={fit} className="a5-fit-row">
                  <span aria-hidden>—</span>
                  {fit}
                </p>
              ))}
            </div>
          </div>

          <div className={`a5-block a5-premise${hasSynergy ? " is-on" : ""}`} aria-hidden={!hasSynergy}>
            <span className="a5-tag a5-tag-green">关键前提</span>
            <p className="a5-premise-lead">关键不是把参与者简单相加</p>
            <div className="a5-contrast">
              <div className="a5-contrast-col a5-contrast-sum">
                <span className="a5-contrast-label">简单相加</span>
                <span className="a5-sum-dots" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <p className="a5-contrast-note">人凑得再多也不算数</p>
              </div>
              <div className="a5-contrast-col a5-contrast-bond">
                <span className="a5-contrast-label">协同合力</span>
                <svg className="a5-bond" viewBox="0 0 240 64" aria-hidden>
                  <path className="a5-bond-line" d="M32 32 L96 32 M96 32 L160 32 M160 32 L224 32" />
                  <path className="a5-bond-line" d="M32 32 L96 10 M96 32 L160 54 M160 32 L224 10" />
                  <g className="a5-bond-nodes">
                    <rect x="20" y="20" width="24" height="24" />
                    <rect x="84" y="20" width="24" height="24" />
                    <rect x="148" y="20" width="24" height="24" />
                    <rect x="212" y="20" width="24" height="24" />
                  </g>
                </svg>
              </div>
            </div>
            <p className="a5-premise-verdict">多方密切协同、形成合力，才是共建</p>
          </div>
        </section>
      </div>
    </div>
  );
}
