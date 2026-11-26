import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

const STATE_BY_STEP = [
  "classification-stage",
  "protection-stage",
  "recovery-destruction-stage",
  "hosting-extension",
] as const;
type A5State = (typeof STATE_BY_STEP)[number];

const STAGES = [
  { idx: "01", name: "分级分类", key: "classify" },
  { idx: "02", name: "保护", key: "protect" },
  { idx: "03", name: "备份与销毁", key: "destroy" },
] as const;

const PROGRESS = ["16.7%", "50%", "83.3%", "100%"] as const;

export default function A005({ step }: ChapterStepProps) {
  const state: A5State = STATE_BY_STEP[step] ?? STATE_BY_STEP[STATE_BY_STEP.length - 1];
  const stageIndex = Math.min(step, 3);
  const hostingVisible = state === "hosting-extension";
  const protectVisible = stageIndex >= 1;
  const destroyVisible = stageIndex >= 2;

  const statusOf = (index: number) => {
    if (stageIndex > index) return "past";
    if (stageIndex === index) return "current";
    return "upcoming";
  };

  return (
    <div
      className={`dl-scene scene-pad${protectVisible ? " is-protect" : ""}${
        destroyVisible ? " is-destroy" : ""
      }${hostingVisible ? " is-hosting" : ""}`}
      style={{ "--dl-progress": PROGRESS[stageIndex] } as CSSProperties}
    >
      <header className="dl-head">
        <p className="dl-layer">
          <span className="dl-layer-num hero-num">05</span>
          数据层
        </p>
        <h2 className="dl-title">全生命周期控制面</h2>
        <span className="dl-head-rule" aria-hidden />
        <p className="dl-head-note">按生命周期管理</p>
      </header>

      <div className="dl-body">
        <div className="dl-rail-row">
          <span className="dl-rail-line" aria-hidden />
          <span className="dl-progress" aria-hidden />
          <div className="dl-stations">
            {STAGES.map((stage, index) => (
              <div className={`dl-station is-${statusOf(index)}`} key={stage.idx}>
                <span className="dl-node">{stage.idx}</span>
                {stageIndex >= index && <span className="dl-stage-name">{stage.name}</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="dl-cards">
          <section className={`dl-card dl-card-classify is-${statusOf(0)}`}>
            <div className="dl-card-body">
              <div className="dl-card-head">
                <span className="dl-card-idx">01</span>
                <p className="dl-card-title">分级分类</p>
              </div>
              <p className="dl-card-lead">敏感程度不同的数据，分开对待</p>
              <div className="dl-classify">
                <div className="dl-classify-group">
                  <span className="dl-sheet">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="dl-sheet">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <span className="dl-classify-divider" aria-hidden />
                <div className="dl-classify-group">
                  <span className="dl-sheet">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="dl-sheet is-muted">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </div>
              <p className="dl-card-note">按敏感程度分组，再进入后续处理</p>
            </div>
          </section>

          <section className={`dl-card dl-card-protect is-${statusOf(1)}${protectVisible ? "" : " is-empty"}`}>
            <div className="dl-card-body">
              <div className="dl-card-head">
                <span className="dl-card-idx">02</span>
                <p className="dl-card-title">保护</p>
              </div>
              <p className="dl-card-lead">按级别脱敏和加密</p>
              <div className="dl-protect">
                <div className="dl-data-row" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="dl-mask">
                  <span className="dl-mask-label">脱敏</span>
                  <div className="dl-mask-blocks" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div className="dl-lock">
                  <span className="dl-lock-body" aria-hidden />
                  <span className="dl-lock-text">加密</span>
                </div>
                <div className="dl-integrity">
                  <span className="dl-integrity-check" aria-hidden />
                  完整性保护
                </div>
              </div>
              <p className="dl-card-note">脱敏后看不出原样，再保证数据完整</p>
            </div>
          </section>

          <section className={`dl-card dl-card-destroy is-${statusOf(2)}${destroyVisible ? "" : " is-empty"}`}>
            <div className="dl-card-body">
              <div className="dl-card-head">
                <span className="dl-card-idx">03</span>
                <p className="dl-card-title">备份与销毁</p>
              </div>
              <p className="dl-card-lead">具备备份与恢复能力</p>
              <div className="dl-backup">
                <div className="dl-cylinder">
                  <span>数据</span>
                </div>
                <div className="dl-arrows" aria-hidden>
                  <span className="dl-arrow is-right" />
                  <span className="dl-arrow is-left" />
                </div>
                <div className="dl-cylinder is-backup">
                  <span>备份</span>
                </div>
              </div>
              <div className="dl-destroy">
                <div className="dl-destroy-sheet" aria-hidden>
                  <i />
                  <i />
                  <i />
                </div>
                <p className="dl-destroy-text">到期安全销毁</p>
              </div>
              <p className="dl-card-note">备份随时可恢复，到期再安全销毁</p>
            </div>
          </section>
        </div>
      </div>

      <div className="dl-extension">
        <span className="dl-branch" aria-hidden />
        <div className="dl-hosting">
          <p className="dl-hosting-label">备份能力延伸</p>
          <p className="dl-hosting-main">按要求托管到国家顶级节点</p>
          <p className="dl-hosting-note">即使本地出问题，节点的运行也还有依托</p>
        </div>
      </div>
    </div>
  );
}
