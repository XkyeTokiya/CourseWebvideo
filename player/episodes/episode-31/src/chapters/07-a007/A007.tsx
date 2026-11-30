import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A007.css";

/* a007 · A-page A007 — parallel-cards-self-contained
   outline: S-A007 / compare-and-reweight
   steps: 1 value-stated · 2 without-node · 3 with-node · 4 cache-gain
   重构：两条水平带对照路径长度 —— 没有递归节点要走四站、自己记三次地址；
   有了递归节点只走一条短路径，缓存收益落在短路径右侧的空白处 */
const stateByStep = ["value-stated", "without-node", "with-node", "cache-gain"] as const;

type A007State = (typeof stateByStep)[number];

export default function A007Chapter({ step }: ChapterStepProps) {
  const state: A007State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const withoutOn = state !== "value-stated";
  const withOn = state === "with-node" || state === "cache-gain";
  const gainOn = state === "cache-gain";

  return (
    <div className="aw-scene scene-pad">
      <header className="aw-head">
        <h1 className="aw-title">递归把客户端解放出来</h1>
        <div className="rule aw-rule" />
      </header>

      <p className="aw-lead">这一套设计的价值在于，它把客户端从复杂的逐级查询里解放出来。</p>

      <div className="aw-board">
        <section className={`aw-band aw-band-without${withoutOn ? " is-on" : ""}`}>
          <span className="aw-band-label">没有递归节点</span>
          <div className="aw-band-main">
            <div className="aw-track">
              <span className="aw-stop aw-stop-origin">客户端</span>
              <span className="aw-hop">
                <em>地址</em>
              </span>
              <span className="aw-stop">国家顶级</span>
              <span className="aw-hop">
                <em>地址</em>
              </span>
              <span className="aw-stop">标识二级</span>
              <span className="aw-hop">
                <em>地址</em>
              </span>
              <span className="aw-stop">企业解析系统</span>
            </div>
            <p className="aw-note">自己记住每一级地址，自己组织一整条查询链</p>
          </div>
        </section>

        <section className={`aw-band aw-band-with${withOn ? " is-on" : ""}`}>
          <span className="aw-band-label">有了递归节点</span>
          <div className="aw-band-main aw-band-main-with">
            <div className="aw-track aw-track-short">
              <span className="aw-stop aw-stop-client aw-stop-origin">客户端</span>
              <span className="aw-hop aw-hop-one">
                <em>一次请求</em>
              </span>
              <span className="aw-gate">递归入口</span>
              <span className="aw-hop aw-hop-short">
                <em>结果</em>
              </span>
              <span className="aw-stop aw-stop-result">拿到结果</span>
            </div>
            <div className={`aw-gain${gainOn ? " is-on" : ""}`}>
              缓存减少重复的逐级查询，提高查询效率和响应速度
            </div>
            <p className="aw-note">只交一次请求，剩下的事由递归系统完成</p>
          </div>
        </section>
      </div>
    </div>
  );
}
