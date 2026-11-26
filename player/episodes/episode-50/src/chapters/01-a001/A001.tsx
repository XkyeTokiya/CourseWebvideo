import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001.css";
import m001 from "./assets/M001.png";

const states = [
  "fork-question-posed",
  "paths-weighed",
  "choice-question-dominant",
] as const;
type A001State = (typeof states)[number];

const PATHS = [
  {
    id: "self",
    label: "自建",
    lead: "带宽、存储、计算",
    detail: "这些家底自己张罗",
  },
  {
    id: "host",
    label: "托管",
    lead: "数据和相关的服务",
    detail: "托付出去",
  },
] as const;

export default function A001({ step }: ChapterStepProps) {
  const state: A001State = states[step] ?? states[states.length - 1]!;
  const weighed = state !== "fork-question-posed";
  const final = state === "choice-question-dominant";

  return (
    <div
      className={`fa-scene scene-pad${weighed ? " is-weighed" : ""}${final ? " is-final" : ""}`}
      data-state={state}
    >
      <div className="fa-top">
        <header className="fa-head">
          <p className="fa-kicker">
            <span className="fa-kicker-mark" aria-hidden />
            企业节点建设模式
          </p>
          <h1 className="fa-title">
            <span>自己建，</span>
            <span>
              还是<em>托给别人管</em>？
            </span>
          </h1>
        </header>

        <figure className="fa-media">
          <div className="fa-media-frame card">
            <img
              src={m001}
              alt="企业评估企业节点建设模式的现场语境占位图，正式素材待提供"
            />
            <span className="fa-media-tag">教学情境 · 匿名企业</span>
          </div>
          <figcaption className="fa-media-caption">
            <span className="fa-media-line" aria-hidden />
            企业评估建设模式的现场语境
          </figcaption>
        </figure>
      </div>

      <section className="fa-fork" aria-label="企业节点建设的两条路径">
        <div className="fa-origin card">
          <span className="fa-origin-badge hero-num">T0</span>
          <p className="fa-origin-kicker">企业已经拿定主意</p>
          <p className="fa-origin-text">
            建设自己的
            <br />
            企业节点
          </p>
        </div>

        <svg
          className="fa-branch"
          viewBox="0 0 200 360"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path className="fa-branch-trunk" d="M0 180 H 88" pathLength={1} vectorEffect="non-scaling-stroke" />
          <path
            className="fa-branch-line is-self"
            d="M88 180 C 132 180 126 82 200 82"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="fa-branch-line is-host"
            d="M88 180 C 132 180 126 278 200 278"
            pathLength={1}
            vectorEffect="non-scaling-stroke"
          />
          <circle className="fa-branch-node" cx="88" cy="180" r="7" />
        </svg>

        <div className="fa-paths">
          {PATHS.map((path) => (
            <article key={path.id} className="fa-path card" data-path={path.id}>
              <div className="fa-path-label">
                <h2>{path.label}</h2>
              </div>
              <div className="fa-path-body">
                <p className="fa-path-lead">{path.lead}</p>
                <p className="fa-path-detail">{path.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="fa-turn" aria-hidden={!final}>
        <p className="fa-turn-context">
          <span className="fa-turn-mark" aria-hidden />
          两边都有道理，也都有要掂量的事情
        </p>
        <p className="fa-turn-question">
          那这个选择<em>到底怎么做？</em>
        </p>
      </div>
    </div>
  );
}
