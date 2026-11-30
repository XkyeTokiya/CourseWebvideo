import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m006 from "./assets/M006.png";
import "./A014.css";

const states = ["scenes-anchored", "adoption-judgment"] as const;
const SCENES = ["智能仓库", "物流运输", "防伪识别", "工业品溯源"] as const;

export default function A014({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const judgmentOn = phase >= 1;

  return (
    <div className={`mf-scene scene-pad mf-phase-${phase}`}>
      <header className="mf-head">
        <h1 className="mf-title">制造业里的典型落点</h1>
      </header>

      <section className="mf-anchor" aria-label="制造业现场与四类场景">
        <span className="mf-anchor-tag">制造业现场</span>
        <div className="mf-scenes">
          {SCENES.map((scene, i) => (
            <span
              key={scene}
              className="mf-scene-chip"
              style={{ "--mf-i": String(i) } as CSSProperties}
            >
              {scene}
            </span>
          ))}
        </div>
        <span className="mf-anchor-line" aria-hidden />
      </section>

      <div className="mf-bottom">
        <div className={`mf-judgment${judgmentOn ? " is-on" : ""}`} aria-hidden={!judgmentOn}>
          <span className="mf-judgment-tag">采用判断</span>
          <p className="mf-judgment-main">这些场景说明机制落在了哪里</p>
          <p className="mf-judgment-sub">
            是否采用，仍要回到成本、干扰、环境与安全约束判断
          </p>
        </div>

        <figure className="mf-media">
          <img
            className="mf-media-img"
            src={m006}
            alt="制造业通用现场场景占位图（M006，原始素材待提供）"
          />
          <figcaption className="mf-media-caption">
            <span className="mf-media-badge">占位图 · 原图待提供</span>
            <span className="mf-media-note">制造业通用现场</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
