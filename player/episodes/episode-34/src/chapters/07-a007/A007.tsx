import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A007.css";

const states = ["read-triggered", "signal-vs-optical"] as const;

export default function A007({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const contrastOn = phase >= 1;

  return (
    <div className={`tr-scene scene-pad tr-phase-${phase}`}>
      <header className="tr-head">
        <h1 className="tr-title">一次读取怎么开始</h1>
      </header>

      <div className="tr-body">
        <figure className="tr-media">
          <img
            className="tr-media-img"
            src={m004}
            alt="读写器与周转箱的非接触读取场景占位图（M004，原始素材待提供）"
          />
          <figcaption className="tr-media-caption">
            <span className="tr-media-badge">占位图 · 原图待提供</span>
            <span className="tr-media-note">读写器与周转箱</span>
          </figcaption>
        </figure>

        <div className="tr-rail" aria-label="读取的发起、触发与光学对照">
          <span className="tr-track" aria-hidden>
            <span className="tr-pulse" />
          </span>

          <article className="tr-node">
            <span className="tr-node-head">
              <span className="tr-node-index">01</span>
              <span className="tr-node-tag">发起</span>
            </span>
            <p className="tr-node-text">读取从读写器发起，发出射频信号</p>
          </article>

          <article className="tr-node">
            <span className="tr-node-head">
              <span className="tr-node-index">02</span>
              <span className="tr-node-tag">触发</span>
            </span>
            <p className="tr-node-text">对象进入作用区域，标签被触发并作出响应</p>
          </article>

          <article
            className={`tr-node tr-node--contrast${contrastOn ? " is-on" : ""}`}
            aria-hidden={!contrastOn}
          >
            <span className="tr-node-head">
              <span className="tr-node-index">03</span>
              <span className="tr-node-tag">对照</span>
            </span>
            <p className="tr-node-text">
              不需要像光学识读那样，把可见图案对准镜头去扫
            </p>
            <span className="tr-node-x" aria-hidden>
              ×
            </span>
          </article>
        </div>
      </div>
    </div>
  );
}
