import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A002.css";

const states = ["system-context-set", "position-anchored", "scope-line-drawn"] as const;

const FUNCTIONS = [
  { no: "01", name: "对象身份", hint: "对象登记" },
  { no: "02", name: "查询路径", hint: "数据查找" },
  { no: "03", name: "业务应用", hint: "业务使用" },
  { no: "04", name: "数据治理", hint: "记录治理" },
  { no: "05", name: "运行状态", hint: "状态观察" },
] as const;

export default function A002Chapter({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const stateIndex = states.indexOf(state);
  const mapOn = stateIndex >= 1;
  const scopeOn = stateIndex >= 2;

  return (
    <div className={`a2-scene scene-pad${mapOn ? " is-map" : ""}${scopeOn ? " is-scope" : ""}`}>
      <header className="a2-head">
        <p className="a2-kicker">定位 · 企业这一侧</p>
        <h1 className="a2-title">企业节点：企业内部的功能边界</h1>
      </header>

      <div className="a2-body">
        <div className="a2-intro" aria-hidden={mapOn}>
          <div className="a2-entry">
            <span className="a2-entry-tag">不只是</span>
            <p className="a2-entry-title">注册入口</p>
            <span className="a2-entry-foot">先想到的第一步</span>
          </div>

          <div className="a2-rack">
            <p className="a2-rack-label">组织成一整套能持续工作的功能体系</p>
            <div className="a2-cards">
              {FUNCTIONS.map((fn, i) => (
                <div
                  key={fn.no}
                  className="a2-card"
                  style={{ "--a2-i": String(i) } as CSSProperties}
                >
                  <span className="a2-card-no hero-num">{fn.no}</span>
                  <span className="a2-card-name">{fn.name}</span>
                  <span className="a2-card-hint">{fn.hint}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="a2-map" aria-hidden={!mapOn}>
          <div className="a2-ribbon">
            <span className="a2-ribbon-label">功能体系</span>
            {FUNCTIONS.map((fn) => (
              <span key={fn.no} className="a2-ribbon-tag">{fn.name}</span>
            ))}
          </div>

          <div className="a2-zones">
            <section className="a2-zone a2-zone-left">
              <p className="a2-zone-label">企业内部</p>
              <div className="a2-zone-chips">
                <span>标识数据</span>
                <span>业务应用</span>
              </div>
              <div className="a2-legacy">
                <span className="a2-legacy-tag">已有业务系统</span>
                <span className="a2-legacy-chip">ERP</span>
                <span className="a2-legacy-chip">MES</span>
                <span className="a2-legacy-mark">不替代</span>
              </div>
            </section>

            <div className="a2-gate">
              <span className="a2-gate-tag">接入边界</span>
              <div className="a2-gate-plate">
                <span className="a2-gate-name">企业节点</span>
                <span className="a2-gate-sub">企业这一侧</span>
              </div>
              <div className="a2-gate-doc">
                <span className="a2-gate-doc-label">注册申请</span>
                <span className="a2-gate-doc-arrow">→</span>
              </div>
            </div>

            <section className="a2-zone a2-zone-right">
              <p className="a2-zone-label">标识解析体系</p>
              <div className="a2-secondary">
                <span className="a2-secondary-tag">归属</span>
                所属二级节点
              </div>
            </section>
          </div>

          <div className={`a2-scope${scopeOn ? " is-on" : ""}`} aria-hidden={!scopeOn}>
            <span className="a2-scope-tag">职责</span>
            <p className="a2-scope-text">把标识这件事做扎实</p>
            <span className="a2-scope-side">不是万能平台</span>
          </div>
        </div>
      </div>
    </div>
  );
}
