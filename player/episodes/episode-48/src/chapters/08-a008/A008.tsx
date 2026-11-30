import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A008.css";

const STATE_BY_STEP = ["update-mechanism", "two-paths-parallel"] as const;

function LinkIcon() {
  return (
    <svg className="ld-link-icon" viewBox="0 0 320 24" aria-hidden>
      <path d="M20 12h280" />
      <path d="M30 4l-10 8 10 8" />
      <path d="M290 4l10 8-10 8" />
    </svg>
  );
}

export default function A008({ step }: ChapterStepProps) {
  const state = STATE_BY_STEP[Math.min(step, STATE_BY_STEP.length - 1)] ?? "update-mechanism";

  return (
    <div className="ld-scene scene-pad" data-state={state}>
      <header className="ld-head">
        <p className="ld-kicker">六类同步 · 第三、四类</p>
        <h1>框架一起更新，属性两条路径</h1>
      </header>

      <section className="ld-mech" aria-label="元数据更新机制">
        <div className="ld-mech-top">
          <div className="ld-mech-track">
            <span className="ld-node">企业节点</span>
            <span className="ld-mech-link">
              <LinkIcon />
              <span className="ld-mech-link-text">建立更新机制</span>
            </span>
            <span className="ld-node">二级节点</span>
          </div>
          <div className="ld-mech-side">
            <span className="ld-side-label">一起更新</span>
            <span className="ld-chip">核心元数据</span>
            <span className="ld-chip">行业元数据</span>
          </div>
        </div>
        <p className="ld-mech-note">框架层的变动，两边保持一致</p>
      </section>

      <div className="ld-ledger">
        <span className="ld-ghost" aria-hidden>
          <span className="ld-ghost-label">主数据 · 上报路径</span>
          <span className="ld-ghost-lines">
            <i />
            <i />
          </span>
        </span>
        <div className="ld-ledger-body">
          <header className="ld-ledger-head">
            <span className="ld-ledger-kicker">主数据同步</span>
            <p className="ld-ledger-basis">
              <span className="ld-basis-label">上报依据</span>
              国家相关要求 · 业务需求
            </p>
          </header>

          <div className="ld-rows">
            <article className="ld-row">
              <span className="ld-row-flag">路径 A</span>
              <div className="ld-route">
                <span className="ld-node ld-node--src">企业节点</span>
                <i className="ld-arrow" aria-hidden />
                <span className="ld-node ld-node--dst">国家顶级节点</span>
              </div>
            </article>

            <article className="ld-row">
              <span className="ld-row-flag">路径 B</span>
              <div className="ld-route">
                <span className="ld-node ld-node--src">企业节点</span>
                <i className="ld-arrow" aria-hidden />
                <span className="ld-node">二级节点</span>
                <i className="ld-arrow" aria-hidden />
                <span className="ld-node ld-node--dst">国家顶级节点</span>
              </div>
            </article>
          </div>
        </div>
      </div>

      <footer className="ld-bound">
        <span className="ld-bound-ghost" aria-hidden>
          格式边界
        </span>
        <div className="ld-bound-cols">
          <div className="ld-bound-col">
            <span className="ld-bound-label">路径</span>
            <p className="ld-bound-main">两条路径并列</p>
            <span className="ld-bound-tags">
              <i>不唯一</i>
              <i>不优先</i>
            </span>
          </div>
          <span className="ld-bound-div" aria-hidden />
          <div className="ld-bound-col ld-bound-col--wide">
            <span className="ld-bound-label">格式</span>
            <p className="ld-bound-main">按核心元数据格式填报</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
