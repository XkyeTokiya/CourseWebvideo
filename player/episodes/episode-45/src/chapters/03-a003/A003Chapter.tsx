import { Fragment } from "react";
import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/m002.png";
import "./A003Chapter.css";

const states = [
  "institution-needed",
  "rules-in-place",
  "supervision-in-place",
  "order-by-rules",
] as const;

const RULE_STEPS = ["注册", "解析", "应用"] as const;
const SUPERVISION_OBJECTS = ["状态", "责任", "异常"] as const;

export default function A003Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1]!;
  const rulesOn =
    state === "rules-in-place" ||
    state === "supervision-in-place" ||
    state === "order-by-rules";
  const supervisionOn =
    state === "supervision-in-place" || state === "order-by-rules";
  const concluded = state === "order-by-rules";

  return (
    <div className={`a3-scene scene-pad a3-state-${state}`}>
      <header className="a3-head">
        <p className="a3-kicker mono">持续运营 · 治理</p>
        <h1 className="a3-title">制度和监督让服务可持续</h1>
        <p className="a3-lede">光靠临时响应，撑不住持续运营。</p>
      </header>

      <div className="a3-main">
        <figure className="a3-media">
          <div className="a3-media-frame card">
            <img src={m002} alt="值班室里，两人隔桌对坐翻阅摊开的文件夹" />
            <span className="a3-media-tag mono">制度语境</span>
          </div>
          <figcaption className="a3-media-cap">
            <span className="a3-media-title">制度与监督工作场景</span>
            <span className="a3-media-note mono">匿名语境示意</span>
          </figcaption>
        </figure>

        <div className="a3-rail">
          <section className="a3-band a3-band--rules card" aria-hidden={!rulesOn}>
            <header className="a3-band-head">
              <span className="a3-band-no hero-num">01</span>
              <span className="a3-band-label mono">制度 / RULES</span>
            </header>
            <div className="a3-band-ghost" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <h2 className="a3-band-title">标识编码和服务管理制度</h2>
            <p className="a3-band-sub">为注册、解析、应用立下管理规则</p>
            <div className="a3-rule-flow">
              {RULE_STEPS.map((item, i) => (
                <Fragment key={item}>
                  {i > 0 && <span className="a3-rule-link" aria-hidden />}
                  <span
                    className="a3-rule-node"
                    style={{ "--a3-i": String(i) } as CSSProperties}
                  >
                    {item}
                  </span>
                </Fragment>
              ))}
            </div>
          </section>

          <section
            className="a3-band a3-band--supervision card"
            aria-hidden={!supervisionOn}
          >
            <header className="a3-band-head">
              <span className="a3-band-no hero-num">02</span>
              <span className="a3-band-label mono">监督 / SUPERVISION</span>
            </header>
            <div className="a3-band-ghost" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <h2 className="a3-band-title">对企业节点的监督管理机制</h2>
            <p className="a3-band-sub">状态、责任、异常都有持续管理对象</p>
            <div className="a3-supervision-grid">
              {SUPERVISION_OBJECTS.map((item, i) => (
                <span
                  key={item}
                  className="a3-supervision-cell"
                  style={{ "--a3-i": String(i) } as CSSProperties}
                >
                  {item}
                </span>
              ))}
              <span className="a3-scan" aria-hidden />
            </div>
          </section>
        </div>
      </div>

      <footer className="a3-order" aria-hidden={!concluded}>
        <span className="a3-order-kicker mono">制度的意义</span>
        <p className="a3-order-text">
          秩序不靠人盯，<em>靠规则维持</em>
        </p>
        <span className="a3-order-seal mono" aria-hidden>
          规则
        </span>
      </footer>
    </div>
  );
}
