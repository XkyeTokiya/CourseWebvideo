import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./CheckOrder.css";
import m002 from "./assets/M002.png";

const states = ["checklist-anchored", "mechanism-linked", "scope-boundary"] as const;

const CHECKS = [
  { key: "方法和目标", note: "先确认" },
  { key: "认证头和内容类型", note: "再核对" },
  { key: "请求数据", note: "需要时按文档填写" },
  { key: "响应", note: "随后只按文档解释" },
] as const;

export default function CheckOrder({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];

  return (
    <div className="ck-scene scene-pad" data-state={state}>
      <h1 className="ck-title">一个核对顺序</h1>

      <div className="ck-main">
        <figure className="ck-photo">
          <img src={m002} alt="占位图：按接口文档逐层核对请求的核对场景" />
          <figcaption className="ck-photo-cap">按文档逐层核对</figcaption>
        </figure>

        <div className="ck-rails">
          <section className="ck-card ck-check" aria-label="核对顺序">
            <ul className="ck-list">
              {CHECKS.map((check, index) => (
                <li
                  key={check.key}
                  className="ck-item"
                  style={{ "--ck-i": index } as CSSProperties}
                >
                  <span className="ck-box" aria-hidden="true" />
                  <span className="ck-item-key">{check.key}</span>
                  <span className="ck-item-note">{check.note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="ck-card ck-link" aria-label="OpenAPI 与标识数据模型的衔接">
            <div className="ck-pair">
              <div className="ck-node">
                <span className="ck-node-name">OpenAPI</span>
                <span className="ck-node-sub">规定调用的表达方式</span>
              </div>
              <div className="ck-bridge" aria-hidden="true">
                <span className="ck-bridge-line" />
                <span className="ck-bridge-label">实际接口文档</span>
                <span className="ck-bridge-line" />
              </div>
              <div className="ck-node">
                <span className="ck-node-name">标识数据模型</span>
                <span className="ck-node-sub">定义业务对象的结构</span>
              </div>
            </div>

            <p className="ck-scope">
              OpenAPI 是标准化的调用入口，不是<em>某一份具体的接口清单</em>，也不是
              <em>固定不变的软件界面</em>。
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
