import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A006.css";
import m002 from "./assets/M002.png";

const states = [
  "custody-defined",
  "trustee-duty",
  "responsibility-kept",
] as const;
type A006State = (typeof states)[number];

export default function A006({ step }: ChapterStepProps) {
  const state: A006State = states[step] ?? states[states.length - 1]!;
  const duty = state !== "custody-defined";
  const kept = state === "responsibility-kept";

  return (
    <div
      className={`hcr-scene scene-pad${duty ? " is-duty" : ""}${kept ? " is-kept" : ""}`}
      data-state={state}
    >
      <header className="hcr-head">
        <p className="hcr-kicker">
          <span className="hcr-kicker-mark" aria-hidden />
          托管交给谁
        </p>
        <h1 className="hcr-title">托管：交给具备能力的机构承载</h1>
      </header>

      <div className="hcr-body">
        <figure className="hcr-media">
          <div className="hcr-media-frame card">
            <img
              src={m002}
              alt="企业运维与托管关系的现场语境占位图（M002），正式素材待提供"
            />
            <span className="hcr-media-tag">教学情境 · 托管</span>
          </div>
          <figcaption className="hcr-media-caption">
            <span className="hcr-media-line" aria-hidden />
            企业运维与托管关系的现场语境
          </figcaption>
        </figure>

        <div className="hcr-rail">
          <span className="hcr-rail-spine" aria-hidden />

          <article className="hcr-read" data-read="1">
            <header className="hcr-read-head">
              <span className="hcr-read-idx hero-num">01</span>
              <div className="hcr-read-heading">
                <p className="hcr-read-kicker">托付关系</p>
                <h2 className="hcr-read-title">数据和服务交给谁承载</h2>
              </div>
            </header>

            <div className="hcr-transfer">
              <div className="hcr-plate is-src">
                <span className="hcr-plate-label">企业节点</span>
                <p className="hcr-plate-text">相关的数据和服务</p>
              </div>
              <svg className="hcr-flow" viewBox="0 0 120 36" aria-hidden>
                <path className="hcr-flow-line" d="M2 18 H98" />
                <path className="hcr-flow-line" d="M88 8 L104 18 L88 28" />
              </svg>
              <div className="hcr-plate is-dst">
                <span className="hcr-plate-label">承载方</span>
                <p className="hcr-plate-text">具备相应服务能力的机构</p>
              </div>
            </div>

            <p className="hcr-examples">
              <span className="hcr-examples-label">例如</span>
              <span className="hcr-example">二级节点</span>
              <span className="hcr-example">国家顶级节点</span>
              <span className="hcr-examples-note">都可能提供委托部署服务</span>
            </p>
          </article>

          <article className="hcr-read" data-read="2" aria-hidden={!duty}>
            <div className="hcr-read-ghost" aria-hidden>
              <span className="hcr-read-ghost-idx">02</span>
              <span className="hcr-read-ghost-label">责任边界</span>
            </div>

            <div className="hcr-read-body">
              <header className="hcr-read-head">
                <span className="hcr-read-idx hero-num">02</span>
                <div className="hcr-read-heading">
                  <p className="hcr-read-kicker">责任边界</p>
                  <h2 className="hcr-read-title">托付不等于放手</h2>
                </div>
              </header>

              <blockquote className="hcr-clause">
                <p className="hcr-clause-kicker">受托部署单位的义务</p>
                <p className="hcr-clause-text">
                  <span className="hcr-clause-actor">受托部署单位</span>
                  <span className="hcr-clause-body">应加强企业节点数据管理、</span>
                  <span className="hcr-clause-body">保障企业合法权益</span>
                </p>
              </blockquote>
            </div>
          </article>
        </div>

        <section className="hcr-conclusion" aria-hidden={!kept}>
          <div className="hcr-conclusion-col">
            <p className="hcr-conclusion-label">托管改变</p>
            <p className="hcr-conclusion-text">服务由谁承载、管理关系怎么摆</p>
          </div>
          <span className="hcr-conclusion-div" aria-hidden />
          <div className="hcr-conclusion-col is-key">
            <p className="hcr-conclusion-label">责任判断</p>
            <p className="hcr-conclusion-text">
              企业自身的数据治理责任<strong>不减少</strong>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
