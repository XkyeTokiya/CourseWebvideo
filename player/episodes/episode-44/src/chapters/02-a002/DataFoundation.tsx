import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./DataFoundation.css";

const stateByStep = [
  "three-data-types-named",
  "three-data-types-scoped",
  "metadata-layer-built",
  "attribute-values-connected",
] as const;
type DataState = (typeof stateByStep)[number];

type DataKind = "register" | "business" | "runtime";

const DATA_TYPES: ReadonlyArray<{
  no: string;
  name: string;
  scope: string;
  kind: DataKind;
}> = [
  { no: "01", name: "标识注册数据", scope: "管标识本身", kind: "register" },
  { no: "02", name: "标识业务数据", scope: "管标识对应的业务对象", kind: "business" },
  { no: "03", name: "系统运行数据", scope: "节点自己的运行记录", kind: "runtime" },
];

function DataGlyph({ kind }: { kind: DataKind }) {
  if (kind === "register") {
    return (
      <svg viewBox="0 0 120 120" aria-hidden>
        <rect x="16" y="30" width="88" height="60" rx="6" />
        <circle cx="34" cy="50" r="7" />
        <path d="M52 48h34M52 60h26M24 76h58" />
        <rect x="88" y="44" width="8" height="8" />
        <rect x="88" y="58" width="8" height="8" />
      </svg>
    );
  }
  if (kind === "business") {
    return (
      <svg viewBox="0 0 120 120" aria-hidden>
        <rect x="42" y="44" width="36" height="32" rx="4" />
        <circle cx="28" cy="30" r="7" />
        <circle cx="92" cy="30" r="7" />
        <circle cx="28" cy="94" r="7" />
        <circle cx="92" cy="94" r="7" />
        <path d="M35 28h50M28 37v50M92 37v50M35 94h50" />
        <path d="M52 60h16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" aria-hidden>
      <rect x="16" y="34" width="88" height="52" rx="6" />
      <path d="M30 72l12-18 10 10 12-22 10 16 10-8" />
      <path d="M48 96h24M60 86v10" />
    </svg>
  );
}

export default function DataFoundation({ step }: ChapterStepProps) {
  const state: DataState = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);
  const scoped = stateIndex >= 1;
  const layerBuilt = stateIndex >= 2;
  const attributeLinked = stateIndex >= 3;

  return (
    <div className="scene-pad a2-scene" data-state={state}>
      <header className="a2-head">
        <p className="a2-kicker">第一问 · 数据</p>
        <h1 className="a2-title">
          三类数据，<em>一套元数据</em>
        </h1>
        <p className="a2-sub">二级节点的数据底座，由数据对象和定义它们的元数据共同构成</p>
      </header>

      <div className="a2-main">
        <div className="a2-foundation">
          <section className={`a2-metadata${layerBuilt ? " is-on" : ""}`}>
            <header className="a2-panel-head">
              <span className="a2-panel-kicker">关联组 · 元数据层</span>
              <span className="a2-panel-tag">{layerBuilt ? "已建立" : "待建立"}</span>
            </header>
            {layerBuilt ? (
              <div className="a2-meta-body">
                <p className="a2-meta-title">元数据 · 元数据库</p>
                <div className="a2-meta-chips">
                  <span>按所服务行业的特点定义</span>
                  <span>元数据库</span>
                </div>
              </div>
            ) : (
              <p className="a2-pending">元数据层与元数据库，待数据对象核对后再建立</p>
            )}
          </section>

          <div className={`a2-bracket${layerBuilt ? " is-on" : ""}`} aria-hidden>
            <svg viewBox="0 0 1132 56" preserveAspectRatio="none">
              <path
                d="M566 2 V18 M182 18 H950 M182 18 V54 M566 18 V54 M950 18 V54"
                pathLength="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          <ol className="a2-grid" aria-label="三类数据对象">
            {DATA_TYPES.map((item, index) => (
              <li
                key={item.no}
                className={`a2-card${scoped ? " is-scoped" : ""}`}
                style={{ "--a2-i": String(index) } as CSSProperties}
              >
                <div className="a2-card-top">
                  <span className="a2-card-idx hero-num">{item.no}</span>
                  <span className="a2-card-tag">{scoped ? "数据对象" : "待展开"}</span>
                </div>
                <span className="a2-card-glyph" aria-hidden>
                  <DataGlyph kind={item.kind} />
                </span>
                <p className="a2-card-name">{item.name}</p>
                {scoped && <p className="a2-card-scope">{item.scope}</p>}
              </li>
            ))}
          </ol>
        </div>

        <aside className={`a2-node${attributeLinked ? " is-on" : ""}`}>
          <header className="a2-panel-head">
            <span className="a2-panel-kicker">支撑说明 · 企业节点</span>
            <span className="a2-panel-tag">{attributeLinked ? "属性值" : "待连接"}</span>
          </header>
          {attributeLinked ? (
            <div className="a2-node-body">
              <div className="a2-node-icon" aria-hidden>
                <svg viewBox="0 0 120 120">
                  <path d="M60 18l32 18v36L60 90 28 72V36z" />
                  <circle cx="60" cy="54" r="12" />
                  <path d="M60 66v12" />
                </svg>
              </div>
              <p className="a2-node-title">企业节点</p>
              <p className="a2-node-text">依据这套元数据，提供标识对象对应的属性值</p>
              <div className="a2-values" aria-label="属性值由元数据约束">
                {[0, 1, 2].map((index) => (
                  <span key={index} style={{ "--a2-v": String(index) } as CSSProperties}>
                    属性值
                  </span>
                ))}
              </div>
              <p className="a2-node-note">元数据约束属性值的填写口径</p>
            </div>
          ) : (
            <p className="a2-pending">企业节点如何提供属性值，待元数据层建立后连接</p>
          )}
          <span className="a2-link" aria-hidden />
        </aside>
      </div>
    </div>
  );
}
