import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./FourLayerChain.css";

const stateByStep = ["chain-assembled", "carrier-layer-located"] as const;

const LAYERS = [
  { no: "01", name: "设备", desc: "工业设备内部嵌入主动载体", tone: "normal" },
  { no: "02", name: "载体", desc: "主动载体承载标识和安全材料", tone: "carrier" },
  { no: "03", name: "服务 / 平台", desc: "通过自身或所在终端的通信能力，连接解析服务或数据平台", tone: "normal" },
  { no: "04", name: "业务入口", desc: "平台提供业务入口", tone: "normal" },
] as const;

export default function FourLayerChain({ step }: ChapterStepProps) {
  const state = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;

  return (
    <div className={`lc-scene scene-pad is-${state}`}>
      <header className="lc-header">
        <p className="lc-kicker">把 UICC 放回整条链上</p>
        <h1 className="lc-title">四层链：设备—载体—服务/平台—业务入口</h1>
      </header>

      <div className="lc-main">
        <ol className="lc-stack">
          {LAYERS.map((layer, index) => (
            <li
              key={layer.no}
              className={`lc-layer lc-layer-${layer.tone}`}
              style={{ "--lc-i": String(index) } as CSSProperties}
            >
              <span className="lc-layer-no hero-num">{layer.no}</span>
              <div className="lc-layer-body">
                <p className="lc-layer-name">{layer.name}</p>
                <p className="lc-layer-desc">{layer.desc}</p>
              </div>
              {layer.tone === "carrier" && (
                <span className="lc-layer-anchor">载体层</span>
              )}
              <span className="lc-layer-link" aria-hidden="true" />
            </li>
          ))}
        </ol>

        <aside className="lc-side">
          <p className="lc-side-label">这条链怎么读</p>
          <p className="lc-side-lead">从设备出发，经过载体，走到业务入口。</p>
          <div className="lc-side-bracket" aria-hidden="true">
            <span className="lc-bracket-line" />
            <span className="lc-bracket-tick" />
            <span className="lc-bracket-tick" />
            <span className="lc-bracket-tick" />
            <span className="lc-bracket-tick" />
          </div>
          <div className="lc-locate">
            <p className="lc-locate-kicker">UICC 的位置</p>
            <p className="lc-locate-main">处在“载体”这一层</p>
            <div className="lc-locate-tags">
              <span className="lc-locate-tag">卡应用区承载工业标识应用</span>
              <span className="lc-locate-tag is-boundary">不是解析节点</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
