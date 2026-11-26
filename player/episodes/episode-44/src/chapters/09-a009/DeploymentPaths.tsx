import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./DeploymentPaths.css";

const stateByStep = [
  "deployment-paths-contrasted",
  "shared-resource-requirement-firmed",
] as const;
type DeploymentState = (typeof stateByStep)[number];

const RESOURCES = ["带宽", "存储", "计算"] as const;

function FlowLink({ delay }: { delay: number }) {
  return (
    <span
      className="a9-link"
      style={{ "--a9-delay": `${delay}ms` } as CSSProperties}
      aria-hidden
    />
  );
}

function MeterArrow() {
  return (
    <svg viewBox="0 0 40 18" aria-hidden>
      <path d="M2 9h30M25 2l8 7-8 7" />
    </svg>
  );
}

export default function DeploymentPaths({ step }: ChapterStepProps) {
  const state: DeploymentState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const requirementFirmed = stateByStep.indexOf(state) >= 1;

  return (
    <div className="scene-pad a9-scene" data-state={state}>
      <header className="a9-head">
        <p className="a9-kicker">第四问 · 部署</p>
        <h1 className="a9-title">部署方式不同，资源要求相同</h1>
      </header>

      <div className="a9-main">
        <section className="a9-col is-self">
          <div className="a9-col-head">
            <span className="a9-col-no">路径一</span>
            <h2>自建部署</h2>
            <span className="a9-col-side">自有 / 租用</span>
          </div>

          <div className="a9-flow">
            <div className="a9-owner">责任主体</div>
            <FlowLink delay={320} />
            <div className="a9-chips">
              <span className="a9-chip">自有资源</span>
              <span className="a9-chip">租用云资源</span>
            </div>
            <FlowLink delay={560} />
            <div className="a9-target">二级节点</div>
          </div>

          <p className="a9-col-copy">依托责任主体自有或租用的云资源建设。</p>
        </section>

        <div className="a9-divider" aria-hidden>
          <span className="a9-divider-line" />
          <span className="a9-divider-tag">对照</span>
          <span className="a9-divider-line" />
        </div>

        <section className="a9-col is-entrusted">
          <div className="a9-col-head">
            <span className="a9-col-no">路径二</span>
            <h2>委托部署</h2>
            <span className="a9-col-side">机构提供</span>
          </div>

          <div className="a9-flow">
            <div className="a9-owner is-org">国家顶级节点运行机构</div>
            <FlowLink delay={400} />
            <div className="a9-chips">
              <span className="a9-chip">部署</span>
              <span className="a9-chip">运行支撑</span>
            </div>
            <FlowLink delay={640} />
            <div className="a9-target">二级节点</div>
          </div>

          <p className="a9-col-copy">由国家顶级节点运行机构提供部署和运行支撑。</p>
        </section>
      </div>

      <section className={`a9-thesis${requirementFirmed ? " is-filled" : ""}`}>
        {requirementFirmed ? (
          <>
            <div className="a9-thesis-copy">
              <span className="a9-thesis-kicker">共同要求</span>
              <p>不管选哪一种，带宽、存储、计算都要满足未来一定时期的业务发展需求。</p>
            </div>
            <div className="a9-meters">
              {RESOURCES.map((label, index) => (
                <div
                  key={label}
                  className="a9-meter"
                  style={{ "--a9-i": String(index) } as CSSProperties}
                >
                  <span className="a9-meter-label">{label}</span>
                  <span className="a9-meter-track" aria-hidden>
                    <span className="a9-meter-fill" />
                  </span>
                  <span className="a9-meter-arrow" aria-hidden>
                    <MeterArrow />
                  </span>
                </div>
              ))}
              <span className="a9-meter-note">支持弹性扩展</span>
            </div>
          </>
        ) : (
          <p className="a9-wait">两侧路径之后，再看共同要求</p>
        )}
      </section>
    </div>
  );
}
