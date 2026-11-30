import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005.css";

const states = ["prefix-entry", "deployment-path", "path-bounded"] as const;
type A005State = (typeof states)[number];

const NODES = [
  {
    num: "01",
    title: "企业前缀申请",
    sub: "流程起点",
    condition: null,
    glyph: "prefix",
  },
  {
    num: "02",
    title: "部署阶段",
    sub: "进入企业节点部署",
    condition: null,
    glyph: "deploy",
  },
  {
    num: "03",
    title: "安装 · 配置 · 节点对接",
    sub: "按版本与环境落地",
    condition: null,
    glyph: "configure",
  },
  {
    num: "04",
    title: "使用标识服务",
    sub: "具备相应条件后",
    condition: "关键节点",
    glyph: "service",
  },
] as const;

const PATH_ITEMS = ["前缀申请", "企业节点部署", "系统配置与对接"] as const;

function NodeGlyph({ kind }: { kind: string }) {
  if (kind === "prefix") {
    return (
      <svg viewBox="0 0 160 120" aria-hidden>
        <rect x="24" y="22" width="112" height="72" rx="12" className="pfl-glyph-main" />
        <path d="M24 46 H136" className="pfl-glyph-line" />
        <circle cx="42" cy="34" r="5" className="pfl-glyph-fill" />
        <path d="M48 34 H74" className="pfl-glyph-line is-soft" />
        <path d="M48 60 H112 M48 76 H96" className="pfl-glyph-line" />
      </svg>
    );
  }
  if (kind === "deploy") {
    return (
      <svg viewBox="0 0 160 120" aria-hidden>
        <rect x="34" y="16" width="92" height="24" rx="8" className="pfl-glyph-main" />
        <rect x="34" y="48" width="92" height="24" rx="8" className="pfl-glyph-main" />
        <rect x="34" y="80" width="92" height="24" rx="8" className="pfl-glyph-main" />
        <circle cx="50" cy="28" r="4" className="pfl-glyph-fill" />
        <circle cx="50" cy="60" r="4" className="pfl-glyph-fill" />
        <circle cx="50" cy="92" r="4" className="pfl-glyph-fill" />
        <path d="M66 28 H108 M66 60 H108 M66 92 H108" className="pfl-glyph-line is-soft" />
      </svg>
    );
  }
  if (kind === "configure") {
    return (
      <svg viewBox="0 0 160 120" aria-hidden>
        <rect x="20" y="44" width="34" height="34" rx="7" className="pfl-glyph-main" />
        <rect x="63" y="20" width="34" height="34" rx="7" className="pfl-glyph-main" />
        <rect x="106" y="44" width="34" height="34" rx="7" className="pfl-glyph-main" />
        <path d="M54 61 H63 M97 37 H106" className="pfl-glyph-line" />
        <path d="M54 61 C 74 61 78 37 97 37" className="pfl-glyph-line is-soft" />
        <circle cx="80" cy="86" r="6" className="pfl-glyph-fill" />
        <path d="M80 80 V61" className="pfl-glyph-line is-soft" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 120" aria-hidden>
      <path d="M80 14 L120 36 V80 L80 102 L40 80 V36 Z" className="pfl-glyph-main" />
      <circle cx="80" cy="58" r="15" className="pfl-glyph-main" />
      <path d="M72 58 L78 64 L90 50" className="pfl-glyph-line is-accent" />
      <path d="M34 58 H22 M126 58 H138 M80 10 V2 M80 114 V106" className="pfl-glyph-line is-soft" />
    </svg>
  );
}

export default function A005({ step }: ChapterStepProps) {
  const state: A005State = states[step] ?? states[states.length - 1]!;
  const deployed = state !== "prefix-entry";
  const bounded = state === "path-bounded";

  return (
    <div
      className={`pfl-scene scene-pad${deployed ? " is-deployed" : ""}${bounded ? " is-bounded" : ""}`}
      data-state={state}
    >
      <header className="pfl-head">
        <p className="pfl-kicker">
          <span className="pfl-kicker-mark" aria-hidden />
          自建怎么走
        </p>
        <h1 className="pfl-title">自建流程：申请、部署、配置与对接</h1>
      </header>

      <div className="pfl-main">
        <div className="pfl-key" aria-hidden={!deployed}>
          <div className="pfl-key-bracket">
            <span className="pfl-key-label">按选用的软件版本和部署环境</span>
          </div>
        </div>

        <div className="pfl-chain" aria-label="自建流程的四个节点">
          {NODES.map((node, index) => {
            const ghost = !deployed && index > 0;
            return (
              <article
                key={node.num}
                className={`pfl-node card${ghost ? " is-ghost" : ""}`}
                data-node={node.num}
                data-key={node.condition ? "true" : undefined}
              >
                <span className="pfl-ghosttag" aria-hidden>
                  STEP {node.num}
                </span>
                <div className="pfl-node-inner" aria-hidden={ghost}>
                  <div className="pfl-glyph">
                    <NodeGlyph kind={node.glyph} />
                  </div>
                  <div className="pfl-node-copy">
                    <span className="pfl-node-num hero-num">{node.num}</span>
                    <h2 className="pfl-node-title">{node.title}</h2>
                    <p className="pfl-node-sub">{node.sub}</p>
                    {node.condition && (
                      <span className="pfl-condition">{node.condition}</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section className="pfl-goal card" aria-hidden={!bounded}>
          <span className="pfl-goal-mark" aria-hidden />
          <div className="pfl-goal-body">
            <div className="pfl-goal-head">
              <p className="pfl-goal-kicker">这条路径要安排</p>
              <div className="pfl-goal-items">
                {PATH_ITEMS.map((item, index) => (
                  <span key={item} className="pfl-goal-item">
                    {item}
                    {index < PATH_ITEMS.length - 1 && (
                      <span className="pfl-goal-arrow" aria-hidden>
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
            <p className="pfl-boundary">
              <span className="pfl-boundary-mark" aria-hidden>
                ×
              </span>
              具体安装步骤由所用产品和部署方案决定
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
