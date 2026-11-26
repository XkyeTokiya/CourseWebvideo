import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m003 from "./assets/M003.png";
import "./CoreThesis.css";

const ITEMS = [
  "先由二级节点向上申请、BMS 审核分配，再由企业申请、SNMS 审核授予",
  "三级系统各管一段：上级审核分配，下级提交申请",
  "获得前缀和标识数据管理，不是同一件事",
  "前缀分配和指向配置，在上级系统的边界之内",
  "申请链解决资源与责任归属；查询怎么到达数据，是后续解析阶段的事",
] as const;

export default function CoreThesis({ step }: ChapterStepProps) {
  return (
    <div className="th-scene scene-pad">
      <header className="th-head">
        <h1 className="th-title">核心判断：前缀不等于数据管理</h1>
        <p className="th-lead">把整套分工放大了看</p>
      </header>

      <div className="th-main">
        <figure className="th-media">
          <img src={m003} alt="企业接入收束场景占位图，正式素材待提供" />
          <figcaption>场景图 · 占位待提供</figcaption>
        </figure>

        <ol className="th-rail">
          {ITEMS.map((item, index) => {
            const on = index <= step;
            const core = index === 2;
            return (
              <li
                className={`th-item${on ? " is-on" : ""}${core ? " is-core" : ""}`}
                key={item}
              >
                <span className="th-idx hero-num">{`0${index + 1}`}</span>
                <p className="th-text">{item}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
