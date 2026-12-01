import { Fragment } from "react";
import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m001 from "./assets/m001.png";
import "./A001Chapter.css";

const states = [
  "built-and-online",
  "three-questions-equal",
  "chain-and-contrast-settled",
] as const;

const QUESTIONS = [
  { tag: "接入", text: "企业节点，愿意接进来吗？" },
  { tag: "服务", text: "注册、解析、应用，能一直稳定用上吗？" },
  { tag: "状态", text: "跑得好不好，有人看得见、管得动吗？" },
] as const;

const CHAIN = ["运营", "服务", "人员", "报备"] as const;

export default function A001Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const questionsOn = state !== "built-and-online";
  const settled = state === "chain-and-contrast-settled";

  return (
    <div className={`a1-scene scene-pad a1-state-${state}`}>
      <header className="a1-top">
        <div className="a1-anchor">
          <span className="a1-t0 hero-num">T0</span>
          <span className="a1-anchor-name">二级节点</span>
        </div>
        <span className="a1-live">
          <i className="a1-live-dot" aria-hidden />
          运行中
        </span>
      </header>

      <div className="a1-head">
        <h1 className="a1-title">
          建成之后，<em>问题才开始</em>
        </h1>
      </div>

      <div className="a1-main">
        <div className="a1-left">
          <section className="a1-qzone" aria-hidden={!questionsOn}>
            <p className="a1-zone-label">建成之后，三个追问</p>
            <ol className="a1-questions">
              {QUESTIONS.map((q, i) => (
                <li
                  key={q.tag}
                  className="a1-qcard card"
                  style={{ "--a1-i": String(i) } as CSSProperties}
                >
                  <div className="a1-qhead">
                    <span className="a1-qidx hero-num">{`Q${i + 1}`}</span>
                    <span className="a1-qtag mono">{q.tag}</span>
                  </div>
                  <p className="a1-qtext">{q.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="a1-boot" aria-hidden={questionsOn}>
            <span className="a1-boot-mark" aria-hidden />
            <div className="a1-boot-copy">
              <p className="a1-boot-kicker mono">建成上线</p>
              <p className="a1-boot-title">系统上线</p>
              <p className="a1-boot-sub">二级节点建成，系统开始运行</p>
            </div>
          </div>

          <div className="a1-merge" aria-hidden={!settled}>
            <svg viewBox="0 0 1128 56" preserveAspectRatio="none" aria-hidden>
              <path pathLength={100} className="a1-merge-path" d="M181 0 C181 30 564 22 564 52" />
              <path pathLength={100} className="a1-merge-path" d="M564 0 L564 52" />
              <path pathLength={100} className="a1-merge-path" d="M947 0 C947 30 564 22 564 52" />
              <circle className="a1-merge-dot" cx="564" cy="52" r="4.5" />
            </svg>
          </div>

          <section className="a1-chain" aria-hidden={!settled}>
            <div className="a1-chain-track">
              {CHAIN.map((name, i) => (
                <Fragment key={name}>
                  {i > 0 && <span className="a1-chain-link" aria-hidden />}
                  <div
                    className="a1-chain-node card"
                    style={{ "--a1-i": String(i) } as CSSProperties}
                  >
                    <span className="a1-chain-idx hero-num">{`0${i + 1}`}</span>
                    <span className="a1-chain-name">{name}</span>
                  </div>
                </Fragment>
              ))}
            </div>
            <p className="a1-chain-caption mono">持续运营的四个相连部分</p>
          </section>
        </div>

        <figure className="a1-media">
          <div className="a1-media-frame card">
            <img src={m001} alt="厂房外的服务台前，一名服务人员背对镜头整理资料" />
            <span className="a1-media-tag mono">现场语境</span>
          </div>
          <figcaption className="a1-media-cap">
            <span className="a1-media-title">工业服务现场</span>
            <span className="a1-media-note mono">匿名语境示意</span>
          </figcaption>
        </figure>
      </div>

      <footer className="a1-contrast" aria-hidden={!settled}>
        <div className="a1-contrast-cell a1-contrast-cell--built">
          <span className="a1-contrast-kicker mono">建成一个系统</span>
          <strong className="a1-contrast-claim">一次性工作</strong>
        </div>
        <span className="a1-contrast-divider" aria-hidden />
        <div className="a1-contrast-cell a1-contrast-cell--run">
          <span className="a1-contrast-kicker mono">让它一直有价值地转下去</span>
          <strong className="a1-contrast-claim">另一种工作的开始</strong>
        </div>
      </footer>
    </div>
  );
}
