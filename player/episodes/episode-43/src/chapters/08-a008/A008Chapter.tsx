import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m004 from "./assets/M004.png";
import "./A008Chapter.css";

const states = ["self-build-defined", "misconception-clarified", "capability-points"] as const;

const CAPABILITIES = [
  "能不能组织起资源",
  "能不能控制建设过程",
  "能不能承担后续运行支撑",
] as const;

export default function A008Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stepIndex = states.indexOf(state);
  const clarified = stepIndex >= 1;
  const judged = stepIndex >= 2;

  return (
    <div className="a8-scene scene-pad" data-state={state}>
      <header className="a8-head">
        <p className="a8-kicker">部署模式 · 自建</p>
        <h2 className="a8-title">自建部署：自有资源不等于自建机房</h2>
      </header>

      <div className="a8-main">
        <figure className="a8-media">
          <div className="a8-photo-frame">
            <img className="a8-photo" src={m004} alt="无品牌基础设施场景占位图" />
            <span className="a8-photo-flag">占位图</span>
          </div>
          <figcaption className="a8-media-cap">
            无品牌基础设施情境 · M004 占位图 · 原图待提供
          </figcaption>
        </figure>

        <div className={`a8-notes${clarified ? " is-two" : ""}${judged ? " is-three" : ""}`}>
          <section className="a8-note a8-note-def">
            <span className="a8-node" aria-hidden>
              01
            </span>
            <p className="a8-note-tag">定义</p>
            <p className="a8-note-text">
              由二级节点的<em>责任主体</em>依托自有资源，自己建设
            </p>
          </section>

          <section className={`a8-note a8-note-fix${clarified ? " is-on" : ""}`} aria-hidden={!clarified}>
            <span className="a8-node a8-node-warn" aria-hidden>
              02
            </span>
            <p className="a8-note-tag a8-note-tag-warn">先澄清一个误会</p>
            <p className="a8-misread">
              <span className="a8-strike">自有资源 = 必须自己建机房</span>
            </p>
            <p className="a8-fix">
              自己租用云资源，<em>同样属于自建</em>这条路径
            </p>
          </section>

          <section className={`a8-note a8-note-point${judged ? " is-on" : ""}`} aria-hidden={!judged}>
            <span className="a8-node a8-node-accent" aria-hidden>
              03
            </span>
            <p className="a8-note-tag">真正的判断点</p>
            <div className="a8-points">
              {CAPABILITIES.map((item, index) => (
                <p key={item} className="a8-point" style={{ "--a8-i": String(index) } as CSSProperties}>
                  <span className="a8-point-mark" aria-hidden />
                  {item}
                </p>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className={`a8-take${judged ? " is-on" : ""}`} aria-hidden={!judged}>
        <span className="a8-take-mark" aria-hidden />
        <p className="a8-take-not">
          判断点<em>不在</em>有没有机房
        </p>
        <span className="a8-take-arrow" aria-hidden>
          →
        </span>
        <p className="a8-take-yes">而在资源组织、过程控制与运行支撑能力</p>
      </div>
    </div>
  );
}
