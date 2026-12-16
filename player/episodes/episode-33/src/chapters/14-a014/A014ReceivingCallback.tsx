import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m005 from "./assets/M005.png";
import "./A014ReceivingCallback.css";

const states = ["scene-recalled", "two-paths-by-division", "constraints-shared"] as const;
type State = (typeof states)[number];

const PATHS_ON_BY_STATE: Record<State, boolean> = {
  "scene-recalled": false,
  "two-paths-by-division": true,
  "constraints-shared": true,
};

const PATHS = [
  {
    id: "linear",
    code: "一维码",
    label: "一维路径",
    conditions: ["信息需求比较简单", "现有一维识读链可复用"],
    result: "一维码足以让方案保持简洁",
  },
  {
    id: "plane",
    code: "二维码",
    label: "二维路径",
    conditions: ["需要更高信息密度", "能稳定完成二维识读"],
    result: "可以优先考虑二维码",
  },
] as const;

function PathGlyph({ kind }: { kind: "linear" | "plane" }) {
  if (kind === "linear") {
    return (
      <span className="a14-glyph a14-glyph--linear" aria-hidden>
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  }
  return (
    <span className="a14-glyph a14-glyph--plane" aria-hidden>
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export default function A014ReceivingCallback({ step }: ChapterStepProps) {
  const state: State = states[step] ?? states[states.length - 1];
  const pathsOn = PATHS_ON_BY_STATE[state];
  const stripOn = state === "constraints-shared";

  return (
    <div className="a14-scene scene-pad">
      <header className="a14-head">
        <div>
          <p className="a14-kicker">收货情境 · 回扣</p>
          <h1 className="a14-title">
            回到收货工位：<em>按任务分工选</em>
          </h1>
        </div>
        <span className="a14-head-rule" aria-hidden />
      </header>

      <div className="a14-main">
        <figure className="a14-media card">
          <img className="a14-media-img" src={m005} alt="M005 占位图：收货工位的现场语境" />
          <span className="a14-media-corner a14-media-corner--tl" aria-hidden />
          <span className="a14-media-corner a14-media-corner--br" aria-hidden />
          <figcaption className="a14-media-caption">
            <span className="a14-media-badge">M005 · 占位图</span>
            <span className="a14-media-note">收货工位 · 现场回扣</span>
          </figcaption>
        </figure>

        <div className="a14-right">
          <section className="a14-recall card">
            <div className="a14-recall-main">
              <span className="a14-recall-tag">同一件货</span>
              <p className="a14-recall-text">一维码贴得，二维码也贴得。</p>
            </div>
            <p className="a14-recall-q">到底选哪种？</p>
          </section>

          <div className={`a14-division${pathsOn ? " is-on" : ""}`}>
            <div className="a14-division-ghost" aria-hidden>
              <span className="a14-small-tag">判断</span>
              <span className="a14-division-ghost-line" />
            </div>
            <div className="a14-division-fill" aria-hidden={!pathsOn}>
              <span className="a14-small-tag a14-small-tag--on">判断</span>
              <p className="a14-division-text">
                答案不是看谁更新，而是<em>看分工</em>。
              </p>
            </div>
          </div>

          <div className="a14-paths">
            {PATHS.map((path, i) => (
              <article
                key={path.id}
                className={`a14-path a14-path--${path.id} card${pathsOn ? " is-on" : ""}`}
                style={{ "--a14-i": String(i) } as CSSProperties}
              >
                <div className="a14-path-head">
                  <span className="a14-path-glyph">
                    <PathGlyph kind={path.id} />
                  </span>
                  <div className="a14-path-titles">
                    <span className="a14-path-code">{path.code}</span>
                    <span className="a14-path-label">{path.label}</span>
                  </div>
                </div>

                <div className="a14-path-content">
                  <div className="a14-path-ghost" aria-hidden>
                    <span className="a14-ghost-node" />
                    <span className="a14-ghost-route" />
                    <span className="a14-ghost-node" />
                    <span className="a14-ghost-result" />
                  </div>

                  <div className="a14-path-body" aria-hidden={!pathsOn}>
                    <div className="a14-path-route">
                      {path.conditions.map((condition, ci) => (
                        <div
                          key={condition}
                          className="a14-cond"
                          style={{ "--a14-ci": String(ci) } as CSSProperties}
                        >
                          <span className="a14-cond-dot" aria-hidden />
                          <span>{condition}</span>
                        </div>
                      ))}
                    </div>
                    <span className="a14-path-arrow" aria-hidden />
                    <div className="a14-path-result">{path.result}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <section className={`a14-strip${stripOn ? " is-on" : ""}`}>
        <div className="a14-strip-ghost" aria-hidden>
          <span className="a14-small-tag">共同约束</span>
          <span className="a14-strip-ghost-line" />
        </div>

        <div className="a14-strip-fill" aria-hidden={!stripOn}>
          <span className="a14-small-tag a14-small-tag--on">共同约束</span>
          <div className="a14-strip-paths" aria-hidden>
            <span className="a14-strip-path">一维路径</span>
            <span className="a14-strip-path">二维路径</span>
          </div>
          <p className="a14-strip-text">
            两条路，都受<strong>码面</strong>、<strong>设备</strong>和<strong>现场条件</strong>的约束。
          </p>
        </div>
      </section>
    </div>
  );
}
