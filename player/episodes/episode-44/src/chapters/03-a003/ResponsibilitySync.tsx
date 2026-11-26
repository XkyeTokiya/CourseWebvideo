import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./ResponsibilitySync.css";

const stateByStep = ["boundary-drawn", "sync-required", "dr-upload-named"] as const;
type ResponsibilityState = (typeof stateByStep)[number];

type CardKind = "boundary" | "sync" | "upload";

const CARDS: ReadonlyArray<{
  no: string;
  kicker: string;
  title: string;
  text: string;
  kind: CardKind;
  wait: string;
}> = [
  {
    no: "01",
    kicker: "责任边界",
    title: "管的是标识数据，不是全部业务系统",
    text: "责任边界：管理标识数据及其元数据，不是把全部业务系统都搬进来",
    kind: "boundary",
    wait: "先划清责任边界",
  },
  {
    no: "02",
    kicker: "数据同步",
    title: "跟上级、下级保持同步",
    text: "与上级、下级之间的数据和运行状态要保持同步，做到准确、一致。",
    kind: "sync",
    wait: "边界确认后，再展开同步要求",
  },
  {
    no: "03",
    kicker: "灾备托管",
    title: "核心数据按托管协议上传",
    text: "按托管协议向国家顶级节点（灾备节点）上传核心数据，可以为应急接管提供支持。",
    kind: "upload",
    wait: "同步关系成立后，再落灾备要求",
  },
];

function CardDemo({ kind }: { kind: CardKind }) {
  if (kind === "boundary") {
    return (
      <svg viewBox="0 0 500 280" aria-hidden>
        <rect x="24" y="26" width="300" height="228" rx="18" className="a3-boundary-path" pathLength="1" vectorEffect="non-scaling-stroke" />
        <rect x="94" y="100" width="160" height="80" rx="10" className="a3-node-box" />
        <text x="174" y="147" textAnchor="middle" className="a3-svg-label is-node">
          二级节点
        </text>
        <rect x="64" y="56" width="96" height="30" rx="4" className="a3-chip-box" />
        <text x="112" y="77" textAnchor="middle" className="a3-svg-chip">
          标识数据
        </text>
        <rect x="188" y="56" width="96" height="30" rx="4" className="a3-chip-box" />
        <text x="236" y="77" textAnchor="middle" className="a3-svg-chip">
          元数据
        </text>
        <rect x="356" y="92" width="120" height="96" rx="8" className="a3-ghost-box" />
        <path d="M370 106l92 68M462 106l-92 68" className="a3-ghost-cross" />
        <text x="416" y="216" textAnchor="middle" className="a3-svg-caption">
          全部业务系统
        </text>
      </svg>
    );
  }
  if (kind === "sync") {
    return (
      <svg viewBox="0 0 500 280" aria-hidden>
        <rect x="170" y="18" width="160" height="50" rx="8" className="a3-node-box" />
        <text x="250" y="49" textAnchor="middle" className="a3-svg-label">
          上级
        </text>
        <rect x="150" y="116" width="200" height="58" rx="10" className="a3-node-box is-current" />
        <text x="250" y="152" textAnchor="middle" className="a3-svg-label is-node">
          二级节点
        </text>
        <rect x="170" y="212" width="160" height="50" rx="8" className="a3-node-box" />
        <text x="250" y="243" textAnchor="middle" className="a3-svg-label">
          下级
        </text>
        <path d="M100 68v164" className="a3-flow-line" />
        <path d="M100 68l-5 9M100 68l5 9M100 232l-5-9M100 232l5-9" className="a3-flow-head" />
        <path d="M400 68v164" className="a3-flow-line" />
        <path d="M400 68l-5 9M400 68l5 9M400 232l-5-9M400 232l5-9" className="a3-flow-head" />
        <circle cx="100" cy="68" r="5" className="a3-packet is-down" />
        <circle cx="400" cy="68" r="5" className="a3-packet is-down" />
        <text x="250" y="196" textAnchor="middle" className="a3-svg-caption">
          数据 + 运行状态
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 500 280" aria-hidden>
      <rect x="136" y="26" width="228" height="58" rx="8" className="a3-node-box is-current" />
      <text x="250" y="52" textAnchor="middle" className="a3-svg-label is-node">
        国家顶级节点
      </text>
      <text x="250" y="72" textAnchor="middle" className="a3-svg-caption">
        灾备节点
      </text>
      <rect x="110" y="206" width="180" height="52" rx="8" className="a3-node-box" />
      <text x="200" y="238" textAnchor="middle" className="a3-svg-label">
        二级节点
      </text>
      <path d="M200 206C200 164 250 136 250 92" className="a3-upload-arc" pathLength="1" vectorEffect="non-scaling-stroke" />
      <path d="M250 92l-7 12M250 92l7 12" className="a3-upload-head" />
      <rect x="296" y="150" width="150" height="42" rx="4" className="a3-chip-box" />
      <text x="371" y="177" textAnchor="middle" className="a3-svg-chip">
        核心数据 · 托管协议
      </text>
      <text x="250" y="118" textAnchor="middle" className="a3-svg-caption">
        托管上传
      </text>
      <text x="428" y="54" textAnchor="middle" className="a3-svg-badge">
        灾备
      </text>
    </svg>
  );
}

export default function ResponsibilitySync({ step }: ChapterStepProps) {
  const state: ResponsibilityState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);

  return (
    <div className="scene-pad a3-scene" data-state={state}>
      <header className="a3-head">
        <p className="a3-kicker">第一问 · 数据边界</p>
        <h1 className="a3-title">数据能管住，还要能同步</h1>
        <p className="a3-sub">先划责任边界，再谈同步与灾备托管</p>
      </header>

      <div className="a3-main">
        <ol className="a3-grid" aria-label="数据责任的三层要求">
          {CARDS.map((card, index) => {
            const filled = stateIndex >= index;
            return (
              <li
                key={card.no}
                className={`a3-card${filled ? " is-filled" : ""}`}
                style={{ "--a3-i": String(index) } as CSSProperties}
              >
                <div className="a3-card-top">
                  <span className="a3-card-idx hero-num">{card.no}</span>
                  <span className="a3-card-kicker">{filled ? card.kicker : "待承接"}</span>
                </div>
                {filled ? (
                  <>
                    <h2 className="a3-card-title">{card.title}</h2>
                    <div className="a3-card-demo">
                      <CardDemo kind={card.kind} />
                    </div>
                    <p className="a3-card-text">{card.text}</p>
                  </>
                ) : (
                  <p className="a3-card-wait">{card.wait}</p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
