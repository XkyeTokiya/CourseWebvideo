import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

/* a005 · A-page A005 — layered-bands-with-side-notes
   outline: S-A005 / ordered-progression
   steps: 1 second-hop · 2 enterprise-address-returned */
const stateByStep = ["second-hop", "enterprise-address-returned"] as const;

type A005State = (typeof stateByStep)[number];

export default function A005Chapter({ step }: ChapterStepProps) {
  const state: A005State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const hop2 = state === "enterprise-address-returned";

  return (
    <div className="ay-scene scene-pad">
      <header className="ay-head">
        <h1 className="ay-title">第二次地址指引</h1>
        <div className="rule ay-rule" />
      </header>

      <div className="ay-main">
        <div className="ay-bands">
          <div className="ay-band ay-band-prev">
            <span className="ay-band-idx">上一站</span>
            <span className="ay-chip ay-chip-dim">国家顶级解析服务节点系统</span>
            <span className="ay-band-link" aria-hidden />
            <span className="ay-tag ay-tag-dim">返回 二级节点地址</span>
          </div>

          <div className={`ay-band ay-band-now${hop2 ? " is-on" : ""}`}>
            <div className="ay-band-row">
              <span className="ay-band-idx">这一站</span>
              <div className="ay-hop">
                <span className="ay-chip ay-chip-from">递归解析服务系统</span>
                <span className="ay-arrow ay-arrow-out" aria-hidden>
                  <em>再查一次</em>
                </span>
                <span className="ay-chip ay-chip-mid">标识二级解析服务节点</span>
                <span className="ay-arrow ay-arrow-back" aria-hidden />
                <span className="ay-chip ay-chip-to">企业解析系统</span>
              </div>
            </div>
            <span className="ay-addr-tag">地址 · 不是数据</span>
          </div>
        </div>

        <aside className={`ay-side${hop2 ? " is-on" : ""}`}>
          <span className="ay-side-label">本步要看清</span>
          <p className="ay-note">
            二级节点同样返回地址信息，这次指向的是企业解析系统；<em>地址还是地址，数据还没出现</em>
          </p>
        </aside>
      </div>
    </div>
  );
}
