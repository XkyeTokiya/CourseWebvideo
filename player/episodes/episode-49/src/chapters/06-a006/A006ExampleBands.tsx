import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006ExampleBands.css";

const states = [
  "prepare-build-bands",
  "call-side-notes-added",
  "version-boundary-flagged",
] as const;
type ExState = (typeof states)[number];

const BANDS = [
  { id: "01", name: "接入准备", desc: "先完成接入准备" },
  { id: "02", name: "建立数据模板", desc: "用模板定义标识的数据模型" },
  { id: "03", name: "注册标识", desc: "按模型录入并完成注册" },
] as const;

export default function A006ExampleBands({ step }: ChapterStepProps) {
  const state: ExState = states[step] ?? states[states.length - 1]!;
  const sided = state !== "prepare-build-bands";
  const bounded = state === "version-boundary-flagged";

  return (
    <div
      className={`ex-scene scene-pad${sided ? " is-side" : ""}${bounded ? " is-bounded" : ""}`}
    >
      <header className="ex-head">
        <p className="ex-kicker">示例串联</p>
        <h1 className="ex-title">沿一个示例串起接口</h1>
      </header>

      <div className="ex-main">
        <section className="ex-mainband">
          <p className="ex-bandlabel">准备与建模 · 按示例顺序</p>
          <ol className="ex-bands">
            {BANDS.map((band, index) => (
              <li
                className="ex-band card"
                key={band.id}
                style={{ "--ex-i": String(index) } as CSSProperties}
              >
                <span className="ex-idx hero-num">{band.id}</span>
                <span className="ex-band-copy">
                  <span className="ex-band-name">{band.name}</span>
                  <span className="ex-band-desc">{band.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <aside className="ex-side">
          <div className="ex-side-frame">
            <span className="ex-side-label">应用侧</span>
            <div className="ex-side-card card">
              <p className="ex-side-head">业务应用</p>
              <p className="ex-side-line">通过身份认证</p>
              <p className="ex-side-line">按需调用标识和数据相关接口</p>
            </div>
          </div>

          <div className="ex-boundary" aria-hidden={!bounded}>
            <span className="ex-boundary-tag">边界</span>
            <p className="ex-boundary-text">
              具体接入过程随产品版本和服务配置不同
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
