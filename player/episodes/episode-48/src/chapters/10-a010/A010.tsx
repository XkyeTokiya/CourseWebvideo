import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010.css";

const STATE_BY_STEP = ["boundaries-stated"] as const;

const REG_PATH = ["企业节点", "二级节点 · 审核", "国家顶级节点"] as const;

const MASTER_PATHS = [
  { key: "A", title: "按国家相关要求", note: "从要求出发的路径", to: "二级节点" },
  { key: "B", title: "按业务需求", note: "从业务出发的路径", to: "二级节点" },
] as const;

const CHAIN_PARTS = ["内容", "方向", "责任"] as const;

export default function A010({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "boundaries-stated";

  return (
    <div className="bl-scene scene-pad" data-state={state}>
      <header className="bl-head">
        <p className="bl-kicker">边界收束 · 三条不能越过的边界</p>
        <h1>三条不能越过的边界</h1>
      </header>

      <div className="bl-cards">
        <section className="bl-card bl-card--audit" aria-label="审核边界">
          <div className="bl-card-head">
            <span className="bl-num hero-num">01</span>
            <div className="bl-card-name">
              <p className="bl-card-label">审核边界</p>
              <h2 className="bl-card-title">审核与转发</h2>
            </div>
            <span className="bl-card-tag">只限一条路径</span>
          </div>

          <div className="bl-gate">
            <span className="bl-gate-caption">注册变更路径</span>

            <div className="bl-gate-flow">
              <span className="bl-gate-spine" aria-hidden />

              <div className="bl-gate-row">
                <span className="bl-gate-node">企业节点</span>
                <span className="bl-gate-side">提交变更申请</span>
              </div>

              <div className="bl-gate-row is-gate">
                <span className="bl-gate-node is-audit">二级节点</span>
                <span className="bl-gate-bar" aria-hidden>
                  <i />
                </span>
                <span className="bl-gate-action">审核 · 转发</span>
              </div>

              <div className="bl-gate-row">
                <span className="bl-gate-node">国家顶级节点</span>
                <span className="bl-gate-side">接收变更结果</span>
              </div>
            </div>
          </div>

          <div className="bl-others">
            <span className="bl-others-caption">其余路径</span>

            <div className="bl-others-row">
              <span className="bl-others-node">
                <i aria-hidden />
                定期同步
              </span>
              <span className="bl-others-node">
                <i aria-hidden />
                业务数据同步
              </span>
              <span className="bl-others-node">
                <i aria-hidden />
                统计与监测
              </span>
            </div>

            <div className="bl-others-verdict">
              <span className="bl-off-track" aria-hidden>
                <i />
                <i />
              </span>
              <span className="bl-others-note">不适用审核与转发</span>
            </div>
          </div>

          <p className="bl-card-foot">
            <b>注册变更</b> 这条路径上，才有审核与转发
          </p>
        </section>

        <section className="bl-card bl-card--path" aria-label="路径边界">
          <div className="bl-card-head">
            <span className="bl-num hero-num">02</span>
            <div className="bl-card-name">
              <p className="bl-card-label">路径边界</p>
              <h2 className="bl-card-title">主数据两条路径</h2>
            </div>
            <span className="bl-card-tag is-equal">并列</span>
          </div>

          <div className="bl-lanes">
            {MASTER_PATHS.map((path, i) => (
              <article
                className="bl-lane"
                key={path.key}
                style={{ "--bl-i": String(i) } as CSSProperties}
              >
                <span className="bl-lane-key">{path.key}</span>
                <div className="bl-lane-body">
                  <p className="bl-lane-title">{path.title}</p>
                  <p className="bl-lane-note">{path.note}</p>
                </div>
                <span className="bl-lane-to">
                  <i className="bl-lane-wire" aria-hidden />
                  <span className="bl-lane-target">{path.to}</span>
                </span>
              </article>
            ))}
          </div>

          <div className="bl-lane-foot">
            <span className="bl-lane-tag">共同出口</span>
            两条路径都往二级节点报到，差别只在依据
          </div>

          <div className="bl-equal">
            <span className="bl-equal-pill">不唯一</span>
            <span className="bl-equal-pill">不优先</span>
            <span className="bl-equal-note">两条路径等权并列，不互为先后</span>
          </div>

          <p className="bl-card-foot">选哪条由要求与需求决定，不由先后决定</p>
        </section>
      </div>

      <footer className="bl-take">
        <span className="bl-take-label">责任链区分</span>

        <div className="bl-chain">
          {CHAIN_PARTS.map((part, i) => (
            <span className="bl-chain-part" key={part} style={{ "--bl-i": String(i) } as CSSProperties}>
              {part}
              {i < CHAIN_PARTS.length - 1 && <i className="bl-chain-dot" aria-hidden />}
            </span>
          ))}
          <span className="bl-chain-tail">是治理责任</span>
        </div>

        <span className="bl-neq" aria-hidden>
          ≠
        </span>

        <div className="bl-plug">
          <span className="bl-plug-text">一套现成的接口实现</span>
          <svg className="bl-plug-slash" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden>
            <line x1="1" y1="4" x2="99" y2="20" pathLength={1} />
          </svg>
        </div>
      </footer>
    </div>
  );
}
