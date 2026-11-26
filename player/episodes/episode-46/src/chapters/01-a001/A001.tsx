import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001.css";

const STATE_BY_STEP = [
  "review-question-posed",
  "six-layers-enumerated",
  "coverage-criterion",
] as const;
type A1State = (typeof STATE_BY_STEP)[number];

const LAYERS = [
  { idx: "01", name: "基础设施" },
  { idx: "02", name: "网络" },
  { idx: "03", name: "应用" },
  { idx: "04", name: "数据" },
  { idx: "05", name: "安全管理" },
  { idx: "06", name: "物理与环境" },
] as const;

export default function A001({ step }: ChapterStepProps) {
  const state: A1State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const layersVisible = state !== "review-question-posed";
  const criteriaVisible = state === "coverage-criterion";

  return (
    <div
      className={`a1-scene scene-pad${layersVisible ? " is-layers" : ""}${
        criteriaVisible ? " is-criteria" : ""
      }`}
    >
      <header className="a1-head">
        <p className="a1-context">
          <span className="a1-context-mark" aria-hidden />
          设想一次安全评审
        </p>
        <span className="a1-head-rule" aria-hidden />
      </header>

      <div className="a1-main">
        <figure className="a1-media">
          <div className="a1-frame">
            <img
              className="a1-photo"
              src={m001}
              alt="匿名安全评审会议现场的占位图，正式配图待提供"
            />
            <span className="a1-frame-tag">M001 · 评审现场占位图</span>
            <span className="a1-frame-flag">正式配图待提供</span>
            <div className="a1-premises">
              <span className="a1-premise" style={{ "--a1-p": "0" } as CSSProperties}>
                <i aria-hidden />
                防火墙 · 已看过
              </span>
              <span className="a1-premise" style={{ "--a1-p": "1" } as CSSProperties}>
                <i aria-hidden />
                防病毒 · 已看过
              </span>
            </div>
          </div>
        </figure>

        <div className="a1-question">
          <div className="a1-note">
            <p className="a1-note-kicker">评审的人问</p>
            <p className="a1-note-hero">
              单靠这些，
              <br />
              你的二级节点
              <br />
              <em>算安全了吗？</em>
            </p>
          </div>
        </div>
      </div>

      <section className="a1-layers" aria-hidden={!layersVisible}>
        <div className="a1-layers-head">
          <p className="a1-layers-title">六个安全层面</p>
          <span className="a1-layers-rule" aria-hidden />
          <p className="a1-layers-note">不是一件设备，也不是一张检查表</p>
        </div>

        <ol className="a1-band">
          {LAYERS.map((layer, index) => (
            <li
              className="a1-band-cell"
              key={layer.idx}
              style={{ "--a1-i": String(index) } as CSSProperties}
            >
              <span className="a1-band-idx hero-num">{layer.idx}</span>
              <span className="a1-band-name">{layer.name}</span>
            </li>
          ))}
        </ol>

        <div className={`a1-coverage${criteriaVisible ? " is-on" : ""}`} aria-hidden>
          <span className="a1-coverage-tag">覆盖</span>
          <span className="a1-coverage-rule" />
          {LAYERS.map((layer, index) => (
            <span
              className="a1-coverage-node"
              key={layer.idx}
              style={{ "--a1-i": String(index) } as CSSProperties}
            />
          ))}
        </div>
      </section>

      <footer className="a1-criteria" aria-hidden={!criteriaVisible}>
        <p className="a1-criteria-label">一次评审要下结论</p>
        <span className="a1-criteria-sep" aria-hidden />
        <p className="a1-criteria-no">不能只凭一两件防护产品</p>
        <span className="a1-criteria-arrow" aria-hidden>
          →
        </span>
        <p className="a1-criteria-yes">
          得看六个层面是不是都得到了<b>覆盖</b>
        </p>
      </footer>
    </div>
  );
}
