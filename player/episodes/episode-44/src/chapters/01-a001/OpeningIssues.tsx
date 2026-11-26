import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import placeholderM001 from "./assets/M001.png";
import "./OpeningIssues.css";

const stateByStep = ["premise-retired", "four-issues-raised", "route-set"] as const;
type OpeningState = (typeof stateByStep)[number];

type GlyphKind = "data" | "interface" | "performance" | "deployment";

const ISSUES: ReadonlyArray<{
  no: string;
  topic: string;
  question: string;
  glyph: GlyphKind;
}> = [
  { no: "01", topic: "数据", question: "要管哪些数据？", glyph: "data" },
  { no: "02", topic: "接口", question: "要跟哪些角色对接？", glyph: "interface" },
  { no: "03", topic: "性能", question: "拿什么证明容量和可用性够用？", glyph: "performance" },
  { no: "04", topic: "部署", question: "业务变大，资源能不能跟着扩？", glyph: "deployment" },
];

function IssueGlyph({ kind }: { kind: GlyphKind }) {
  if (kind === "data") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden>
        <ellipse cx="36" cy="17" rx="23" ry="8" />
        <path d="M13 17v19c0 4.4 10.3 8 23 8s23-3.6 23-8V17" />
        <path d="M13 36v19c0 4.4 10.3 8 23 8s23-3.6 23-8V36" />
      </svg>
    );
  }
  if (kind === "interface") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden>
        <rect x="5" y="8" width="22" height="16" />
        <rect x="45" y="48" width="22" height="16" />
        <path d="M27 16h13v22" />
        <path d="M37 33l3 5 3-5" />
        <path d="M45 56H32V34" />
        <path d="M35 39l-3-5-3 5" />
      </svg>
    );
  }
  if (kind === "performance") {
    return (
      <svg viewBox="0 0 72 72" aria-hidden>
        <path d="M10 49a26 26 0 0 1 52 0" />
        <path d="M15 40l4 2M36 25v5M57 40l-4 2" />
        <line x1="36" y1="49" x2="52" y2="31" />
        <circle cx="36" cy="49" r="3.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 72 72" aria-hidden>
      <rect x="16" y="46" width="40" height="12" />
      <rect x="16" y="27" width="40" height="12" />
      <rect x="16" y="8" width="40" height="12" />
      <path d="M10 14l-4 4 4 4M62 58l4-4-4-4" />
    </svg>
  );
}

export default function OpeningIssues({ step }: ChapterStepProps) {
  const state: OpeningState =
    stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const stateIndex = stateByStep.indexOf(state);
  const cardsFilled = stateIndex >= 1;
  const routeSet = stateIndex >= 2;

  return (
    <div className="scene-pad a1-scene" data-state={state}>
      <header className="a1-head">
        <p className="a1-kicker">二级节点建设 · 上线验收</p>
        <h1 className="a1-title">
          系统能跑，<em>就算建成？</em>
        </h1>
        <p className="a1-sub">上线验收，先回答四个问题</p>
      </header>

      <div className="a1-main">
        <div className="a1-board">
          <section
            className={`a1-premise${cardsFilled ? " is-retired" : ""}`}
            aria-label="旧认知：系统能跑就算建成"
          >
            <span className="a1-premise-kicker">旧认知 · 能跑即建成</span>
            <div className="a1-premise-line">
              <span>选好模式</span>
              <i>＋</i>
              <span>部署解析软件</span>
              <i>＋</i>
              <span>系统能跑</span>
              <i>＝</i>
              <b>建成</b>
            </div>
            <span className="a1-stamp" aria-hidden>
              不等于建成
            </span>
            <svg className="a1-slash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <line x1="2" y1="12" x2="98" y2="88" pathLength="1" vectorEffect="non-scaling-stroke" />
            </svg>
          </section>

          <ol className="a1-grid" aria-label="四个验收问题">
            {ISSUES.map((issue, index) => (
              <li
                key={issue.no}
                className={`a1-card${cardsFilled ? " is-filled" : ""}`}
                style={{ "--a1-i": String(index) } as CSSProperties}
              >
                <div className="a1-card-top">
                  <span className="a1-card-idx hero-num">{issue.no}</span>
                  <span className="a1-card-state">{cardsFilled ? "验收问题" : "待展开"}</span>
                </div>
                {cardsFilled ? (
                  <div className="a1-card-body">
                    <div className="a1-card-copy">
                      <p className="a1-card-topic">{issue.topic}</p>
                      <p className="a1-card-question">{issue.question}</p>
                    </div>
                    <span className="a1-glyph" aria-hidden>
                      <IssueGlyph kind={issue.glyph} />
                    </span>
                  </div>
                ) : (
                  <p className="a1-card-empty">问题待落位</p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <aside className="a1-side">
          <figure className="a1-media">
            <img src={placeholderM001} alt="上线前技术评审会议现场，占位图" />
            <figcaption>
              <span className="a1-media-id">M001 · 技术评审现场</span>
              <span className="a1-media-note">占位图 · 原图待提供</span>
            </figcaption>
          </figure>

          <section
            className={`a1-position${cardsFilled ? " is-on" : ""}`}
            aria-label="二级节点在链条中的位置"
          >
            <header className="a1-position-head">
              <span className="a1-position-title">
                {cardsFilled ? "二级节点 · 承上启下" : "二级节点 · 角色位置"}
              </span>
              <span className="a1-position-tag">{cardsFilled ? "向上 / 向下" : "待标出"}</span>
            </header>
            {cardsFilled ? (
              <div className="a1-position-body">
                <svg className="a1-axis" viewBox="0 0 44 178" preserveAspectRatio="none" aria-hidden>
                  <line x1="22" y1="8" x2="22" y2="170" pathLength="1" vectorEffect="non-scaling-stroke" />
                  <path d="M22 8l-6 12M22 8l6 12" />
                  <path d="M22 170l-6-12M22 170l6-12" />
                </svg>
                <ul className="a1-tier-list">
                  <li>
                    <span className="a1-tier-name">国家顶级节点</span>
                    <span className="a1-tier-role">向上对接</span>
                  </li>
                  <li className="is-current">
                    <span className="a1-tier-name">二级节点</span>
                    <span className="a1-tier-role">本轮主体</span>
                  </li>
                  <li>
                    <span className="a1-tier-name">企业节点</span>
                    <span className="a1-tier-role">向下连接</span>
                  </li>
                </ul>
              </div>
            ) : (
              <p className="a1-position-pending">承上启下的位置，待四问立起后再标出</p>
            )}
          </section>
        </aside>
      </div>

      <section className={`a1-route${routeSet ? " is-on" : ""}`} aria-hidden={!routeSet}>
        <span className="a1-route-kicker">本集路线</span>
        <ol className="a1-route-track">
          {ISSUES.map((issue, index) => (
            <li key={issue.no} style={{ "--a1-i": String(index) } as CSSProperties}>
              <span className="a1-route-no hero-num">{issue.no}</span>
              <span className="a1-route-name">{issue.topic}</span>
            </li>
          ))}
        </ol>
        <span className="a1-route-goal">每一层都落到可复核的问题</span>
      </section>
    </div>
  );
}
