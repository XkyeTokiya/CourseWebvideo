import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/M002.png";
import "./PairReading.css";

const PAIRS = [
  { a: "BMS", b: "SNMS", cap: "国家顶级节点 ↔ 二级节点" },
  { a: "SNMS", b: "ENMS", cap: "二级节点 ↔ 企业节点" },
  { a: "BMS", b: "ENMS", cap: "国家顶级节点 ↔ 企业节点" },
] as const;

export default function PairReading({ step }: ChapterStepProps) {
  const bounded = step >= 1;

  return (
    <div className={`ip-scene scene-pad${bounded ? " is-bounded" : ""}`}>
      <header className="ip-head">
        <h1 className="ip-title">三级系统的两两交互</h1>
        <p className="ip-lead">把三个系统放在一起，看它们之间的两两交互</p>
      </header>

      <div className="ip-main">
        <figure className="ip-media">
          <img src={m002} alt="教材图 3-23 三级业务管理系统交互重绘图" />
          <figcaption>教材图 3-23 · 重绘图 · M002</figcaption>
        </figure>

        <aside className="ip-rail">
          <p className="ip-kicker">两两交互</p>
          <ul className="ip-pairs">
            {PAIRS.map((pair, index) => (
              <li
                className="ip-pair"
                key={pair.cap}
                style={{ "--ip-i": String(index) } as CSSProperties}
              >
                <div className="ip-pair-line">
                  <span className="ip-chip">{pair.a}</span>
                  <span className="ip-link" aria-hidden="true" />
                  <span className="ip-chip">{pair.b}</span>
                </div>
                <p className="ip-pair-cap">{pair.cap}</p>
              </li>
            ))}
          </ul>

          <div className="ip-note">
            <p>交互关系说明系统之间存在联系。</p>
            <p>不等于企业申请可以跳过二级节点，也不表示完整的接口时序。</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
