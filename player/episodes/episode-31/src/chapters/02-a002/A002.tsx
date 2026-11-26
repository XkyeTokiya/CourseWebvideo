import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

/* a002 · A-page A002 — parallel-cards-self-contained
   outline: S-A002 / equal-weight-accumulation
   steps: 1 definition-assembled · 2 plain-reading-appended
          3 entry-role-established · 4 route-sheltered-from-client */
const stateByStep = [
  "definition-assembled",
  "plain-reading-appended",
  "entry-role-established",
  "route-sheltered-from-client",
] as const;

type A002State = (typeof stateByStep)[number];

export default function A002Chapter({ step }: ChapterStepProps) {
  const state: A002State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const plainOn = state !== "definition-assembled";
  const supportOn = state === "entry-role-established" || state === "route-sheltered-from-client";
  const shielded = state === "route-sheltered-from-client";

  return (
    <div className="ad-scene scene-pad">
      <header className="ad-head">
        <h1 className="ad-title">什么是递归解析</h1>
        <div className="rule ad-rule" />
      </header>

      <div className="ad-stack">
        <section className="ad-def card">
          <div className="ad-def-text">
            <span className="ad-label">定义</span>
            <p className="ad-def-sentence">
              {/* 单行渲染：exact guidance 需要逐字连续，不能因换行插入空格 */}
              工业互联网标识递归解析，是<span className="ad-mark">标识解析体系</span>里的一类解析方式：通过<span className="ad-mark">递归节点</span>完成标识的查询与解析，把标识编码解析成具体的网络地址或相关信息，用来给物理实体和数字对象定位、查信息。
            </p>
          </div>

          <div className="ad-def-flow" aria-hidden>
            <span className="ad-token ad-code">标识编码</span>
            <span className="ad-arrow" />
            <span className="ad-token ad-node">递归节点</span>
            <span className="ad-arrow" />
            <span className="ad-outcomes">
              <span className="ad-token ad-out">网络地址</span>
              <span className="ad-token ad-out">相关信息</span>
            </span>
          </div>

          <p className={`ad-plain${plainOn ? " is-on" : ""}`}>
            说通俗点：输入一个编码，解析结果可以是地址或相关信息。
          </p>
        </section>

        <section className={`ad-effect card${supportOn ? " is-on" : ""}`}>
          <span className="ad-label">作用</span>
          <div className="ad-effect-body">
            <span className="ad-object ad-object-physical">物理实体</span>
            <span className="ad-object ad-object-digital">数字对象</span>
            <span className="ad-effect-link" aria-hidden />
            <span className="ad-effect-verb">定位 · 查信息</span>
          </div>
        </section>

        <section className={`ad-entry card${supportOn ? " is-on" : ""}${shielded ? " is-shielded" : ""}`}>
          <div className="ad-entry-text">
            <span className="ad-label">入口</span>
            <p className="ad-entry-main">递归节点是标识解析体系的统一入口，代表发起查询的一方完成逐级查找。</p>
            <p className="ad-entry-shelter">
              发起方不需要知道国家顶级、二级、企业解析系统各自在哪，把请求交给递归入口，等着拿结果。
            </p>
          </div>

          <div className="ad-gate" aria-hidden>
            <span className="ad-request">请求</span>
            <span className="ad-gate-plate">递归入口</span>
            <span className="ad-curtain" />
            <span className="ad-ghosts">
              <span>国家顶级</span>
              <span>二级节点</span>
              <span>企业解析系统</span>
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
