import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A004BarcodeDirection.css";

const states = ["direction-structure", "advantages-to-scenes"] as const;

const ADVANTAGES = ["成本低", "标签容易制作", "设备操作直接"] as const;
const SCENES = ["零售", "图书", "邮政", "仓储物流"] as const;

const BARS: Array<[number, number]> = [
  [56, 72],
  [32, 52],
  [78, 88],
  [28, 38],
  [62, 66],
  [96, 92],
  [38, 44],
  [68, 74],
  [24, 34],
  [46, 60],
  [86, 84],
  [30, 42],
  [64, 70],
  [40, 50],
];

export default function A004BarcodeDirection({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const readingOn = state === "advantages-to-scenes";

  return (
    <div className={`a4-scene scene-pad${readingOn ? " is-reading" : ""}`}>
      <header className="a4-head">
        <div>
          <p className="a4-kicker">一维码 · 单向结构</p>
          <h1 className="a4-title">
            一维码：<em>一个方向</em>上的条与空
          </h1>
        </div>
        <span className="a4-head-tag">只在一个方向表达信息</span>
      </header>

      <div className="a4-main">
        <section className="a4-rail">
          <span className="a4-axis" aria-hidden>
            <span className="a4-axis-arrow" />
          </span>

          <div className="a4-node a4-node--direction">
            <span className="a4-node-kicker">01 方向</span>
            <p className="a4-node-text">只沿一个方向记录信息</p>
          </div>

          <div className="a4-node a4-node--structure">
            <div className="a4-node-head">
              <span className="a4-node-kicker">02 结构</span>
              <span className="a4-node-hint">宽度与间隔</span>
            </div>
            <div className="a4-bars" aria-hidden>
              {BARS.map(([w, h], i) => (
                <span
                  key={`${w}-${h}`}
                  className="a4-bar"
                  style={{ "--a4-w": `${w}px`, "--a4-h": `${h}px`, "--a4-i": String(i) } as CSSProperties}
                />
              ))}
            </div>
            <p className="a4-node-text">不同宽度、不同间隔的条和空，组成可识读的图形。</p>
          </div>

          <div className={`a4-reading${readingOn ? " is-on" : ""}`}>
            <div className="a4-read-block">
              <span className="a4-node-kicker">03 优势</span>
              <div className="a4-chips">
                {ADVANTAGES.map((item) => (
                  <span key={item} className="a4-chip">{item}</span>
                ))}
              </div>
            </div>
            <div className="a4-read-block">
              <span className="a4-node-kicker">04 成熟场景</span>
              <div className="a4-tags">
                {SCENES.map((item) => (
                  <span key={item} className="a4-tag">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <figure className="a4-media card">
          <img className="a4-media-img" src={m002} alt="成熟逐件识读现场图占位，原始现场图待提供" />
          <figcaption className="a4-media-caption">
            <span className="a4-media-badge">占位图 · 现场图待提供</span>
            <span className="a4-media-note">逐件识读 · 现场语境</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
