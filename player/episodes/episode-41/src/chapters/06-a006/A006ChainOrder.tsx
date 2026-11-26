import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A006ChainOrder.css";

const states = ["chain-order-restored", "cooperation-stated"] as const;

export default function A006ChainOrder({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const cooperation = state === "cooperation-stated";

  return (
    <div className={`cn-scene scene-pad${cooperation ? " is-coop" : ""}`}>
      <header className="cn-head">
        <div className="cn-head-main">
          <p className="cn-kicker">A006 · 同一上报链</p>
          <h1 className="cn-title">一条上报链上的先后分工</h1>
        </div>
        <div className="cn-head-side">
          <p className="cn-head-tag">图 + 两级阅读</p>
          <p className="cn-head-note">先看分工，再看配合</p>
        </div>
      </header>

      <div className="cn-body">
        <figure className="cn-media card">
          <img
            className="cn-media-img"
            src={m002}
            alt="上报链在现场的图占位，原始现场图待提供"
          />
          <figcaption className="cn-media-caption">
            <span className="cn-media-badge">占位图 · 原图待提供</span>
            <span className="cn-media-note">上报链在现场的语境</span>
          </figcaption>
        </figure>

        <section className="cn-rail">
          <div className="cn-rail-head">
            <span className="cn-rail-kicker">两级阅读</span>
            <span className="cn-rail-note">从分工到配合</span>
          </div>

          <article className="cn-item card">
            <span className="cn-item-idx hero-num">01</span>
            <div className="cn-item-copy">
              <span className="cn-item-tag">分工</span>
              <p className="cn-item-title">先确认通信的主体是谁</p>
              <p className="cn-item-note">再保护要传出的业务内容</p>
            </div>
            <div className="cn-order" aria-hidden>
              <span className="cn-order-chip">确认主体</span>
              <span className="cn-order-link" />
              <span className="cn-order-chip">保护内容</span>
            </div>
          </article>

          <article className="cn-item cn-item--coop card" aria-hidden={!cooperation}>
            <span className="cn-item-idx hero-num">02</span>
            <div className="cn-item-copy">
              <span className="cn-item-tag">配合</span>
              <p className="cn-item-title">关注点不同，但可以在同一条链上配合</p>
              <p className="cn-item-note">两件事不互相替代，只是各管一段</p>
            </div>
          </article>

          <p className="cn-boundary" aria-hidden={!cooperation}>
            先后是职责依赖，不是接口时序
          </p>
        </section>
      </div>
    </div>
  );
}
