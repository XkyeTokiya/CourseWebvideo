import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./WrapCheck.css";
import m003 from "./assets/M003.png";

const STATE_BY_STEP = [
  "summary-anchored",
  "criteria-shown",
  "chain-checked",
  "judgment-settled",
] as const;
type WrapState = (typeof STATE_BY_STEP)[number];

const CRITERIA = ["是否进入流程？", "是否连接不同主体？", "能否持续运行？"] as const;
const CHAIN = ["编码设计", "数据建模", "载体选择", "节点建设与运营"] as const;
const NEXT_ENTRY = ["对象", "环节", "产业链"] as const;

export default function WrapCheck({ step }: ChapterStepProps) {
  const state: WrapState = STATE_BY_STEP[step] ?? STATE_BY_STEP.at(-1)!;
  const chainOn = state === "chain-checked" || state === "judgment-settled";
  const settled = state === "judgment-settled";

  return (
    <div className="wc-scene scene-pad" data-state={state}>
      <header className="wc-head">
        <h1 className="wc-title">建设不停，应用加深</h1>
      </header>

      <div className="wc-main">
        <figure className="wc-media card">
          <div className="wc-photo">
            <img src={m003} alt="回扣开篇工业现场占位图（M003，现场照片待提供）" />
            <span className="wc-ph-tag">现场图占位 · 待提供</span>
          </div>
          <figcaption className="wc-cap">
            <p className="wc-cap-main">回扣开篇的工业现场</p>
            <p className="wc-cap-note">把阶段判断落回真实生产环境</p>
          </figcaption>
        </figure>

        <div className="wc-right">
          <section className={`wc-summary${settled ? " is-settled" : ""}`}>
            <p className="wc-summary-main">
              从建设走向应用 <em>≠</em> 建设任务结束
            </p>
            <div className="wc-summary-continue">
              <span className="wc-summary-label">继续推进</span>
              <span className="wc-summary-items">
                <span>节点能力</span>
                <span>技术和标准</span>
                <span>数据流通与安全保障</span>
              </span>
            </div>
            <p className="wc-summary-focus">评价重心：建起来 → 用起来</p>
          </section>

          <section className="wc-check card">
            <header className="wc-check-head">
              <p className="wc-check-kicker">
                <span className="wc-square" aria-hidden />
                完整应用链检验
              </p>
              <p className="wc-check-note">从链条各环节，回看能否支撑真实业务贯通</p>
            </header>

            <div className="wc-criteria">
              {CRITERIA.map((item, index) => (
                <div
                  className="wc-criterion"
                  key={item}
                  style={{ "--wc-i": String(index) } as CSSProperties}
                >
                  <span className="wc-criterion-mark" aria-hidden>
                    ?
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="wc-chain" aria-hidden={!chainOn}>
              {CHAIN.map((link, index) => (
                <span className="wc-chain-group" key={link}>
                  <span
                    className="wc-chain-link"
                    data-lit={chainOn}
                    style={{ "--wc-i": String(index) } as CSSProperties}
                  >
                    {link}
                  </span>
                  <i className="wc-chain-arrow" aria-hidden>
                    →
                  </i>
                </span>
              ))}
              <span className="wc-chain-end" data-lit={chainOn}>
                能否支撑真实业务贯通
              </span>
            </div>
          </section>

          <div className="wc-entry" aria-hidden={!settled}>
            <span className="wc-entry-label">下一集入口</span>
            <div className="wc-entry-items">
              {NEXT_ENTRY.map((item) => (
                <span className="wc-entry-item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
