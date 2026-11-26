import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002Chapter.css";

const states = ["position-anchored", "service-node-affirmed"] as const;

export default function A002Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const affirmed = state === "service-node-affirmed";

  return (
    <div className="a2-scene scene-pad" data-state={state}>
      <header className="a2-anchor">
        <span className="a2-anchor-mark dot-accent" aria-hidden />
        <span className="a2-anchor-title">标识解析体系</span>
        <span className="a2-anchor-rule" aria-hidden />
        <span className="a2-anchor-meta">一句话定位</span>
      </header>

      <div className="a2-head">
        <p className="a2-kicker">二级节点 · 先看它站在哪</p>
        <h2 className="a2-title">先交代一句它的位置</h2>
      </div>

      <div className="a2-map">
        <div className="a2-bracket" aria-hidden>
          <span className="a2-bracket-text">承上启下</span>
          <span className="a2-bracket-frame" />
        </div>

        <div className="a2-stack">
          <div className="a2-tier-top card">
            <span className="a2-tier-name">国家顶级节点</span>
          </div>

          <div className="a2-link a2-link-up" aria-hidden>
            <span className="a2-link-line" />
            <span className="a2-link-arrow" />
            <span className="a2-link-label">向上对接</span>
          </div>

          <div className="a2-node-mid">
            <span className="a2-node-name">二级节点</span>
            <span className="a2-node-sub">面向一个行业建设</span>
          </div>

          <div className="a2-link a2-link-down">
            <span className="a2-link-line" aria-hidden />
            <span className="a2-link-label">向下服务</span>
            <svg className="a2-branch" viewBox="0 0 780 46" aria-hidden>
              <path className="a2-branch-line" d="M390 0 V14" />
              <path className="a2-branch-line" d="M84 14 H696" />
              <path className="a2-branch-line" d="M84 14 V34 M390 14 V34 M696 14 V34" />
              <path className="a2-branch-head" d="M76 26 L84 36 L92 26 M382 26 L390 36 L398 26 M688 26 L696 36 L704 26" />
            </svg>
          </div>

          <div className="a2-industry">
            <span className="a2-industry-name">这个行业里的企业节点</span>
            <span className="a2-industry-dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </div>
        </div>

        <span className="a2-spacer" aria-hidden />
      </div>

      <div className={`a2-support${affirmed ? " is-on" : ""}`} aria-hidden={!affirmed}>
        <div className="a2-support-main">
          <span className="a2-support-mark" aria-hidden />
          <p className="a2-support-text">
            它是<em>这个行业自己的服务节点</em>
          </p>
        </div>
        <p className="a2-support-next">位置只作一句话背景 · 接着看建它的两件事</p>
      </div>
    </div>
  );
}
