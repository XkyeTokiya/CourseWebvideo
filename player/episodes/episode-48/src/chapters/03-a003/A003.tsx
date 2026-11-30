import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./A003.css";

const STATE_BY_STEP = ["maintenance-cards-set", "two-rhythms-shown", "relay-to-top"] as const;

const REQUIREMENTS = ["正确", "安全", "实时更新维护"] as const;
const UPDATES = ["企业基本信息", "企业标识前缀"] as const;

function LoopIcon() {
  return (
    <svg className="rz-icon" viewBox="0 0 56 56" aria-hidden>
      <path d="M44 24a18 18 0 1 0 3 12" />
      <path d="M44 24v-10M44 24h-10" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg className="rz-icon" viewBox="0 0 56 56" aria-hidden>
      <path d="M31 6L13 32h12l-2 18 20-28H31z" />
    </svg>
  );
}

export default function A003({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "maintenance-cards-set";

  return (
    <div className="rz-scene scene-pad" data-state={state}>
      <header className="rz-head">
        <p className="rz-kicker">注册数据 · 维护与上行</p>
        <h1>先维护，再上行</h1>
      </header>

      <div className="rz-body">
        <div className="rz-flow">
          <div className="rz-spine" aria-hidden>
            <span className="rz-line">
              <i className="rz-line-fill" />
            </span>
            <span className="rz-station rz-station--one">01</span>
            <span className="rz-station rz-station--two">02</span>
            <span className="rz-station rz-station--three">03</span>
          </div>

          <div className="rz-stages">
            <section className="rz-stage rz-stage--one">
              <div className="rz-issue-cards">
                <article className="rz-card rz-card--req">
                  <p className="rz-card-label">维护要求</p>
                  <ul className="rz-req-list">
                    {REQUIREMENTS.map((requirement, index) => (
                      <li
                        key={requirement}
                        className="rz-req"
                        style={{ "--rz-i": String(index) } as CSSProperties}
                      >
                        <i aria-hidden />
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </article>
                <article className="rz-card rz-card--update">
                  <p className="rz-card-label">更新内容</p>
                  <ul className="rz-update-list">
                    {UPDATES.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </section>

            <section className="rz-stage rz-stage--two">
              <span className="rz-ghost" aria-hidden>
                <span className="rz-ghost-label">同步节奏</span>
              </span>
              <div className="rz-rhythm-cards">
                <article className="rz-card rz-rhythm" style={{ "--rz-i": "0" } as CSSProperties}>
                  <span className="rz-rhythm-icon">
                    <LoopIcon />
                  </span>
                  <p className="rz-rhythm-title">定期同步</p>
                  <p className="rz-rhythm-sub">注册信息定期同步</p>
                </article>
                <article className="rz-card rz-rhythm" style={{ "--rz-i": "1" } as CSSProperties}>
                  <span className="rz-rhythm-icon">
                    <BoltIcon />
                  </span>
                  <p className="rz-rhythm-title">变更时实时申请</p>
                  <p className="rz-rhythm-sub">向二级节点提交申请</p>
                </article>
              </div>
            </section>

            <section className="rz-stage rz-stage--three">
              <span className="rz-ghost" aria-hidden>
                <span className="rz-ghost-label">上行接力</span>
              </span>
              <div className="rz-relay">
                <div className="rz-relay-head">
                  <p className="rz-relay-label">上行接力</p>
                  <span className="rz-relay-tag">仅注册变更路径</span>
                </div>
                <div className="rz-relay-track">
                  <div className="rz-node" style={{ "--rz-i": "0" } as CSSProperties}>
                    <span className="rz-node-name">企业节点</span>
                    <span className="rz-node-sub">提交变更</span>
                  </div>
                  <span className="rz-arrow" aria-hidden />
                  <div className="rz-node" style={{ "--rz-i": "1" } as CSSProperties}>
                    <span className="rz-node-name">二级节点</span>
                    <span className="rz-node-sub">审核</span>
                  </div>
                  <span className="rz-arrow" aria-hidden />
                  <div className="rz-node" style={{ "--rz-i": "2" } as CSSProperties}>
                    <span className="rz-node-name">国家顶级节点</span>
                    <span className="rz-node-sub">同步上行</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <figure className="rz-media">
          <div className="rz-media-frame card">
            <img src={m002} alt="匿名运维人员维护数据记录的现场占位图，正式素材待提供" />
          </div>
          <figcaption className="rz-media-note">M002 · 现场占位图（原图待提供）</figcaption>
        </figure>
      </div>
    </div>
  );
}
