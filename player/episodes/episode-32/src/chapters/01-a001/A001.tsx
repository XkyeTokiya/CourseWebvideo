import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001.css";
import m001 from "./assets/M001.png";

const STATE_BY_STEP = [
  "scene-anchored",
  "distinction-stated",
  "chain-assembled",
] as const;

type A001State = (typeof STATE_BY_STEP)[number];

const CHAIN_STEPS = ["编码", "注册", "请求", "解析", "返回"] as const;

function StatusGlyph({
  resolved,
  dashed = false,
}: {
  resolved: boolean;
  dashed?: boolean;
}) {
  return (
    <svg
      className={`a1-glyph${resolved ? " is-resolved" : ""}${dashed ? " is-dashed" : ""}`}
      viewBox="0 0 48 48"
      aria-hidden
    >
      <circle className="a1-glyph-ring" cx="24" cy="24" r="19" />
      <path
        className="a1-glyph-question"
        d="M 19 17 C 19 10, 29 10, 29 18 C 29 23, 24 23, 24 28 M 24 34 L 24 35"
      />
      <path className="a1-glyph-check" d="M 15 25 L 21 31 L 33 17" />
    </svg>
  );
}

export default function A001({ step }: ChapterStepProps) {
  const state: A001State =
    STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const distinctionOn = state !== "scene-anchored";
  const chainOn = state === "chain-assembled";

  return (
    <div className={`a1-scene scene-pad a1-${state}`}>
      <figure className="a1-media">
        <div className="a1-frame">
          <img
            className="a1-img"
            src={m001}
            alt="检修人员面对设备部件的现场占位图，原图待提供"
          />
          <div className="a1-scrim" aria-hidden />
          <span className="a1-ph-badge">占位图 · 原图待提供</span>

          <div className="a1-target" aria-hidden>
            <span className="a1-target-tag">部件 · 带标识</span>
            <span className={`a1-recognized${distinctionOn ? " is-on" : ""}`}>
              <span className="a1-recognized-dot" />
              对象已认出
            </span>
          </div>

          <span className="a1-scan" aria-hidden />

          <figcaption className="a1-caption">
            <span className="a1-caption-kicker">检修现场</span>
            <span className="a1-caption-main">部件上带着标识</span>
          </figcaption>
        </div>
      </figure>

      <div className="a1-content">
        <header className="a1-head">
          <p className="a1-eyebrow">标识创新应用的</p>
          <h1 className="a1-title">端到端业务闭环</h1>
        </header>

        <p className="a1-situation">
          一位检修人员站在设备面前，部件上带着标识。
          <br />
          他想让业务系统把部件的维护信息调出来。
        </p>

        <section
          className={`a1-distinction${distinctionOn ? " is-on" : ""}`}
          aria-hidden={!distinctionOn}
        >
          <p className="a1-exact">
            认出这个对象，和拿到可以用的结果，是<em>两回事</em>。
          </p>

          <div className="a1-sockets">
            <div className="a1-socket a1-socket-known">
              <div className="a1-socket-head">
                <span className="a1-socket-tag">标识能回答</span>
                <StatusGlyph resolved />
              </div>
              <p className="a1-socket-main">它是谁</p>
              <span className="a1-socket-note">已认出</span>
            </div>

            <div className="a1-gap" aria-hidden>
              ≠
            </div>

            <div className="a1-socket a1-socket-open">
              <div className="a1-socket-head">
                <span className="a1-socket-tag">
                  <span className="a1-tag-open">回答不了</span>
                  <span className="a1-tag-resolved">有着落</span>
                </span>
                <StatusGlyph resolved={chainOn} dashed={!chainOn} />
              </div>
              <p className="a1-socket-main">
                信息在哪
                <br />
                能不能拿到
              </p>
              <span className="a1-socket-note">
                <span className="a1-note-open">待接入</span>
                <span className="a1-note-resolved">沿链回到请求方</span>
              </span>
            </div>
          </div>
        </section>

        <section
          className={`a1-chain${chainOn ? " is-on" : ""}`}
          aria-hidden={!chainOn}
        >
          <p className="a1-chain-kicker">光靠一个编码不够</p>

          <div className="a1-rail">
            <span className="a1-rail-line" aria-hidden />
            <ol className="a1-nodes">
              {CHAIN_STEPS.map((name, i) => (
                <li
                  className="a1-node"
                  key={name}
                  style={{ "--a1-i": String(i) } as CSSProperties}
                >
                  <span className="a1-node-index hero-num">{`0${i + 1}`}</span>
                  <span className="a1-node-name">{name}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="a1-return" aria-hidden>
            <svg
              className="a1-return-svg"
              viewBox="0 0 1000 76"
              preserveAspectRatio="none"
            >
              <path
                className="a1-return-path"
                pathLength={1}
                vectorEffect="non-scaling-stroke"
                d="M 900 8 C 900 58, 860 64, 780 64 L 600 64 C 540 64, 520 46, 520 20"
              />
              <polygon
                className="a1-return-head"
                points="520,4 511,20 529,20"
              />
            </svg>
            <span className="a1-return-label">结果回到请求方</span>
          </div>
        </section>
      </div>
    </div>
  );
}
