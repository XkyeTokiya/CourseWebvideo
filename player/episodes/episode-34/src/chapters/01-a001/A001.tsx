import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/M001.png";
import "./A001.css";

const states = ["goods-on-trailer", "register-pressure", "two-questions"] as const;
type GqState = (typeof states)[number];

/* 拖车上的周转箱：示意图形，不是可读标签，也不含品牌与读取结果 */
const CRATES: Array<[number, number]> = [
  [8, 72],
  [76, 72],
  [144, 72],
  [42, 14],
  [110, 14],
];

const QUEUE_X = Array.from({ length: 13 }, (_, i) => 8 + i * 44);

function CrateStack() {
  return (
    <svg viewBox="0 0 260 150" className="gq-crates" aria-hidden>
      <line x1="0" y1="132" x2="260" y2="132" className="gq-trailer-deck" />
      <circle cx="60" cy="142" r="8" className="gq-trailer-wheel" />
      <circle cx="202" cy="142" r="8" className="gq-trailer-wheel" />
      {CRATES.map(([x, y], i) => (
        <g
          key={`${x}-${y}`}
          className="gq-crate"
          style={{ "--gq-i": String(i) } as CSSProperties}
        >
          <rect x={x} y={y} width={58} height={54} className="gq-crate-box" />
          <line x1={x} y1={y} x2={x + 58} y2={y + 54} className="gq-crate-brace" />
          <line x1={x + 58} y1={y} x2={x} y2={y + 54} className="gq-crate-brace" />
        </g>
      ))}
    </svg>
  );
}

function ScanQueue() {
  return (
    <svg viewBox="0 0 640 118" className="gq-queue" aria-hidden>
      <line x1="0" y1="100" x2="640" y2="100" className="gq-queue-rail" />
      {QUEUE_X.map((x, i) => (
        <g key={x} className="gq-queue-item">
          <rect x={x} y={62} width={30} height={30} className="gq-queue-crate" />
          <line x1={x} y1={62} x2={x + 30} y2={92} className="gq-queue-brace" />
          <line x1={x + 30} y1={62} x2={x} y2={92} className="gq-queue-brace" />
          <rect
            x={x - 4}
            y={58}
            width={38}
            height={38}
            className="gq-queue-ready"
            style={{ "--gq-i": String(i) } as CSSProperties}
          />
        </g>
      ))}
      <circle cx="590" cy="80" r="3" className="gq-queue-dot" />
      <circle cx="604" cy="80" r="3" className="gq-queue-dot is-faint" />
      <circle cx="618" cy="80" r="3" className="gq-queue-dot is-fainter" />
      <g className="gq-wand">
        <rect x="0" y="0" width="56" height="20" rx="4" className="gq-wand-body" />
        <path d="M10 20 h14 l6 26 h-26 z" className="gq-wand-grip" />
        <circle cx="56" cy="10" r="4" className="gq-wand-tip" />
        <polygon points="56,12 86,62 26,62" className="gq-wand-beam" />
      </g>
    </svg>
  );
}

export default function A001({ step }: ChapterStepProps) {
  const state: GqState = states[step] ?? states[states.length - 1]!;
  const phase = states.indexOf(state);
  const pressureOn = phase >= 1;
  const questionsOn = phase >= 2;

  return (
    <div className={`gq-scene scene-pad gq-phase-${phase}`}>
      <header className="gq-head">
        <h1 className="gq-title">
          <span>一批货，</span>
          <span>
            能不能自己<em>“报到”</em>？
          </span>
        </h1>
      </header>

      <div className="gq-body">
        <figure className="gq-media">
          <img
            className="gq-media-img"
            src={m001}
            alt="通用仓储通道与拖车周转箱场景占位图（M001，原始素材待提供）"
          />
          <figcaption className="gq-media-caption">
            <span className="gq-media-badge">占位图 · 原图待提供</span>
            <span className="gq-media-note">通用仓储通道 · 拖车上的周转箱</span>
          </figcaption>
        </figure>

        <section className="gq-stair" aria-label="从情境到两个问题">
          <article className="gq-tier gq-tier--scene">
            <div className="gq-tier-gutter">
              <span className="gq-tier-index">01</span>
              <span className="gq-tier-flow" aria-hidden />
            </div>
            <div className="gq-tier-body">
              <p className="gq-tier-label">情境</p>
              <div className="gq-scene-row">
                <p className="gq-tier-title">仓库里进了一批货，一箱一箱码在拖车上。</p>
                <CrateStack />
              </div>
            </div>
          </article>

          <article className={`gq-tier gq-tier--pressure${pressureOn ? " is-on" : ""}`}>
            <div className="gq-tier-gutter">
              <span className="gq-tier-index">02</span>
              <span className="gq-tier-flow" aria-hidden />
            </div>
            <div className="gq-tier-body" aria-hidden={!pressureOn}>
              <p className="gq-tier-label">登记</p>
              <p className="gq-tier-title">给每箱都登记，就得一件一件凑上去扫。</p>
              <div className="gq-queue-panel">
                <ScanQueue />
                <div className="gq-pressure-row">
                  <span className="gq-pressure-note">几百件下来</span>
                  <span className="gq-pressure-chip">人累</span>
                  <span className="gq-pressure-chip">时间也拖</span>
                </div>
              </div>
            </div>
          </article>

          <article className={`gq-tier gq-tier--questions${questionsOn ? " is-on" : ""}`}>
            <div className="gq-tier-gutter">
              <span className="gq-tier-index">03</span>
            </div>
            <div className="gq-tier-body" aria-hidden={!questionsOn}>
              <p className="gq-tier-label">两个待解问题</p>
              <div className="gq-qrow">
                <div className="gq-qcard card">
                  <span className="gq-qtag">问题 01</span>
                  <p className="gq-qtext">
                    为什么<em>不用接触</em>，就能识别对象？
                  </p>
                  <span className="gq-qmark" aria-hidden>
                    ?
                  </span>
                </div>
                <div className="gq-qcard card">
                  <span className="gq-qtag">问题 02</span>
                  <p className="gq-qtext">
                    为什么<em>一次识读</em>，能拿到多个标签的内容？
                  </p>
                  <span className="gq-qmark" aria-hidden>
                    ?
                  </span>
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
