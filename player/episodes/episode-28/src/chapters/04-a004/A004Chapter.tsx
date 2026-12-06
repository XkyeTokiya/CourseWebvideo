import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import m002 from "./assets/m002.png";
import "./A004Chapter.css";

const ROWS = [
  {
    idx: "01",
    system: "顶级节点智能分布式标识解析系统",
    line: "解析与统一管理",
    claim: "解析得统一",
  },
  {
    idx: "02",
    system: "工业互联网融合标识递归解析系统",
    line: "递归查询的支撑",
    claim: "查询能递归",
  },
  {
    idx: "03",
    system: "工业互联网运行监测平台",
    line: "对整个体系运行状态的总体感知",
    claim: "运行看得见",
  },
] as const;

export default function A004Chapter({ step }: ChapterStepProps) {
  const mapped = step >= 1;
  const claims = step >= 2;

  return (
    <div className="a4-scene scene-pad" data-step={step}>
      <header className="a4-head">
        <h1 className="a4-title">三类系统构成</h1>
        <span className="a4-head-rule rule" aria-hidden />
      </header>

      <div className="a4-main">
        <figure className="a4-media">
          <div className="a4-frame card">
            <img
              src={m002}
              alt="教材图 3-18 顶级节点系统构成重绘图"
              draggable={false}
            />
            <span className="a4-fig-tag">教材图 3-18 · 重绘图 · M002</span>
          </div>
        </figure>

        <div className={`a4-notes${mapped ? " is-mapped" : ""}`}>
          {ROWS.map((row, i) => (
            <div
              className="a4-row"
              key={row.idx}
              style={{ "--a4-i": String(i) } as CSSProperties}
            >
              <span className="a4-idx hero-num">{row.idx}</span>
              <div className="a4-row-text">
                <p className="a4-system">{row.system}</p>
                <p className="a4-line">{row.line}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`a4-claims${claims ? " is-on" : ""}`} aria-hidden={!claims}>
        {ROWS.map((row, i) => (
          <p
            className="a4-claim"
            key={row.claim}
            style={{ "--a4-i": String(i) } as CSSProperties}
          >
            {row.claim}
          </p>
        ))}
      </div>
    </div>
  );
}
