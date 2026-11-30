import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./UplinkRequest.css";

const states = [
  "route-declared",
  "uplink-request-assembled",
  "prefix-assigned",
  "two-actions-separated",
] as const;
type UplinkState = (typeof states)[number];

const REQUEST_ITEMS = [
  "与国家顶级节点之间的前缀解析配置",
  "企业标识前缀的申请与分配",
  "数据备案",
] as const;

export default function UplinkRequest({ step }: ChapterStepProps) {
  const state: UplinkState = states[step] ?? states[states.length - 1]!;
  const requested = step >= 1;
  const assigned = step >= 2;
  const separated = step >= 3;

  return (
    <div
      className={`ur-scene scene-pad${requested ? " is-requested" : ""}${
        assigned ? " is-assigned" : ""
      }${separated ? " is-separated" : ""}`}
    >
      <header className="ur-head">
        <h1 className="ur-title">上行：SNMS 找 BMS</h1>
        <p className="ur-lead">企业通过二级节点申请，不直接向上一级跳级申请</p>
      </header>

      <div className="ur-route">
        <span className="ur-skip" aria-hidden="true">
          <b>✕ 不跳级</b>
        </span>
        <div className="ur-node is-context">
          <span className="ur-node-kicker">接入方</span>
          <span className="ur-node-name">企业</span>
        </div>
        <span className="ur-arrow" aria-hidden="true" />
        <div className={`ur-node${requested ? " is-active" : ""}`}>
          <span className="ur-node-kicker">二级节点</span>
          <span className="ur-node-name">SNMS</span>
        </div>
        <span className="ur-arrow" aria-hidden="true" />
        <div className={`ur-node is-dest${assigned ? " is-active" : ""}`}>
          <span className="ur-node-kicker">国家顶级节点</span>
          <span className="ur-node-name">BMS</span>
        </div>
      </div>

      <div className="ur-panels">
        <section className={`ur-card card${requested ? " is-on" : ""}`}>
          <p className="ur-card-kicker">上行申请</p>
          <h2 className="ur-card-title">提交二级节点申请</h2>
          <ul className="ur-items">
            {REQUEST_ITEMS.map((item, index) => (
              <li key={item} style={{ "--ur-i": String(index) } as CSSProperties}>
                {item}
              </li>
            ))}
          </ul>
          <p className="ur-card-foot">把二级节点的服务范围接入上层体系</p>
        </section>

        <section className={`ur-card card is-review${assigned ? " is-on" : ""}`}>
          <p className="ur-card-kicker">BMS 处理</p>
          <h2 className="ur-card-title">审核，再分配</h2>
          <div className="ur-actions">
            <div className="ur-action">
              <span className="ur-action-idx hero-num">1</span>
              <div className="ur-action-copy">
                <p className="ur-action-name">审核</p>
                <p className="ur-action-note">收到申请以后进行审核</p>
              </div>
            </div>
            <div className="ur-action">
              <span className="ur-action-idx hero-num">2</span>
              <div className="ur-action-copy">
                <p className="ur-action-name">分配</p>
                <p className="ur-action-note">向二级节点分配二级节点标识前缀</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <p className="ur-takeaway">
        审核和分配是两个分开的责任动作：审核归审核，分配归分配。
      </p>
    </div>
  );
}
