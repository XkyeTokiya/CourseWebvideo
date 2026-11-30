import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./A006.css";

const states = ["structure-stated", "role-analogy", "power-modes-open", "power-modes-classified"] as const;

const POWER = [
  { tag: "主动标签", text: "通常自带电源，可以主动发送信号", from: 2 },
  { tag: "无源被动标签", text: "从读写器的射频信号获取能量，再作出响应", from: 2 },
  { tag: "电池辅助被动标签", text: "电池为芯片或传感器供电，通信仍由读写器信号触发", from: 3 },
] as const;

export default function A006({ step }: ChapterStepProps) {
  const phase = Math.max(0, states.indexOf(states[step] ?? states[states.length - 1]!));
  const analogyOn = phase >= 1;
  const powerOn = phase >= 2;
  const classified = phase >= 3;

  return (
    <div className={`tg-scene scene-pad tg-phase-${phase}`}>
      <header className="tg-head">
        <h1 className="tg-title">标签：芯片、天线和三种供电方式</h1>
      </header>

      <div className="tg-body">
        <figure className="tg-media">
          <img
            className="tg-media-img"
            src={m003}
            alt="标签附着在周转箱上的近景场景占位图（M003，原始素材待提供）"
          />
          <figcaption className="tg-media-caption">
            <span className="tg-media-badge">占位图 · 原图待提供</span>
            <span className="tg-media-note">标签附着在周转箱上</span>
          </figcaption>
        </figure>

        <section className="tg-rail" aria-label="标签的结构与供电分类">
          <div className="tg-structure">
            <p className="tg-formula">
              <span>芯片</span>
              <em>＋</em>
              <span>天线</span>
              <i>组成电子标签</i>
            </p>
            <div className="tg-structure-row">
              <article className="tg-part">
                <span className="tg-part-tag">芯片</span>
                <p className="tg-part-text">存储数据、处理信号</p>
              </article>
              <article className="tg-part">
                <span className="tg-part-tag">天线</span>
                <p className="tg-part-text">接收和发射射频信号</p>
              </article>
            </div>
          </div>

          <div className={`tg-analogy${analogyOn ? " is-on" : ""}`} aria-hidden={!analogyOn}>
            <span className="tg-analogy-tag">打个比方</span>
            <div className="tg-analogy-map">
              <span className="tg-map-from">芯片</span>
              <span className="tg-map-arrow" aria-hidden>
                →
              </span>
              <span className="tg-map-to">记忆和大脑</span>
            </div>
            <div className="tg-analogy-map">
              <span className="tg-map-from">天线</span>
              <span className="tg-map-arrow" aria-hidden>
                →
              </span>
              <span className="tg-map-to">对外的耳朵和嘴</span>
            </div>
          </div>

          <div className={`tg-power${powerOn ? " is-on" : ""}`} aria-hidden={!powerOn}>
            <p className="tg-power-head">按供电和通信方式区分</p>
            <div className="tg-power-list">
              {POWER.map((mode) => {
                const visible = phase >= mode.from;
                return (
                  <article key={mode.tag} className={`tg-mode${visible ? " is-on" : ""}`}>
                    <span className="tg-mode-tag">{mode.tag}</span>
                    <p className="tg-mode-text">{mode.text}</p>
                  </article>
                );
              })}
            </div>
            <p className={`tg-classification${classified ? " is-on" : ""}`}>
              按供电和通信方式区分，是标签自身的分类差异
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
