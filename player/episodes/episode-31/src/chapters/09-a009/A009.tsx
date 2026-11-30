import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A009.css";

/* a009 · A-page A009 — parallel-cards-with-takeaway
   outline: S-A009 / compare-and-reweight
   steps: 1 address-returns-equal · 2 data-return-only
          3 two-kinds-separated · 4 scope-bounded */
const stateByStep = [
  "address-returns-equal",
  "data-return-only",
  "two-kinds-separated",
  "scope-bounded",
] as const;

type A009State = (typeof stateByStep)[number];

const RETURN_ADDR = [
  { src: "国家顶级解析服务节点系统", out: "二级节点地址" },
  { src: "标识二级解析服务节点", out: "企业解析系统地址" },
] as const;

export default function A009Chapter({ step }: ChapterStepProps) {
  const state: A009State = stateByStep[step] ?? stateByStep[stateByStep.length - 1];
  const dataOn = state !== "address-returns-equal";
  const boundaryOn = state === "two-kinds-separated" || state === "scope-bounded";
  const takeawayOn = state === "scope-bounded";

  return (
    <div className="ao-scene scene-pad">
      <header className="ao-head">
        <h1 className="ao-title">三类返回，对照收尾</h1>
        <div className="rule ao-rule" />
      </header>

      <div className="ao-body">
        <section className="ao-panel ao-panel-addr">
          <span className={`ao-panel-label${boundaryOn ? " is-on" : ""}`}>前两级只给地址</span>
          <div className="ao-rows">
            {RETURN_ADDR.map((r) => (
              <div className="ao-row" key={r.src}>
                <span className="ao-idx">{String(RETURN_ADDR.indexOf(r) + 1).padStart(2, "0")}</span>
                <span className="ao-src">{r.src}</span>
                <span className="ao-arrow" aria-hidden />
                <span className="ao-out">{r.out}</span>
              </div>
            ))}
          </div>
        </section>

        <span className={`ao-divide${boundaryOn ? " is-on" : ""}`} aria-hidden />

        <section className={`ao-panel ao-panel-data${dataOn ? " is-on" : ""}`}>
          <span className={`ao-panel-label${boundaryOn ? " is-on" : ""}`}>企业层才给数据</span>
          <div className="ao-rows">
            <div className="ao-row">
              <span className="ao-idx">03</span>
              <span className="ao-src">企业解析系统</span>
              <span className="ao-arrow ao-arrow-data" aria-hidden />
              <span className="ao-out ao-out-data">企业应用数据</span>
            </div>
          </div>
        </section>
      </div>

      <div className={`ao-takeaway${takeawayOn ? " is-on" : ""}`}>
        解析得到的地址或信息，可以支持跨企业、跨地区和跨行业的对象定位与查询；一次查询获得的是与标识对应的信息，不等于企业的全部业务数据都对外开放。
      </div>
    </div>
  );
}
