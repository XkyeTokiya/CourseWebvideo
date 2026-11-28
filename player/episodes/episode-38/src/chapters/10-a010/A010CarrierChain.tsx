import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A010CarrierChain.css";

const states = [
  "chain-started",
  "module-stage",
  "object-anchor",
  "identity-follows-flow",
] as const;

function ObjectGlyph() {
  return (
    <svg viewBox="0 0 90 70" className="ch-glyph" aria-hidden>
      <rect x="18" y="18" width="54" height="34" rx="3" className="ch-glyph-box" />
      <line x1="18" y1="30" x2="72" y2="30" className="ch-glyph-line" />
      <circle cx="25" cy="24" r="2.5" className="ch-glyph-dot" />
    </svg>
  );
}

function TerminalGlyph() {
  return (
    <svg viewBox="0 0 90 70" className="ch-glyph" aria-hidden>
      <rect x="22" y="10" width="40" height="40" rx="4" className="ch-glyph-box" />
      <rect x="29" y="17" width="26" height="20" rx="2" className="ch-glyph-screen" />
      <line x1="22" y1="58" x2="62" y2="58" className="ch-glyph-line" />
    </svg>
  );
}

function ModuleGlyph() {
  return (
    <svg viewBox="0 0 90 70" className="ch-glyph" aria-hidden>
      <rect x="26" y="18" width="38" height="34" rx="3" className="ch-glyph-box" />
      <line x1="10" y1="27" x2="26" y2="27" className="ch-glyph-line" />
      <line x1="10" y1="36" x2="26" y2="36" className="ch-glyph-line" />
      <line x1="10" y1="45" x2="26" y2="45" className="ch-glyph-line" />
      <line x1="64" y1="27" x2="80" y2="27" className="ch-glyph-line" />
      <line x1="64" y1="36" x2="80" y2="36" className="ch-glyph-line" />
      <line x1="64" y1="45" x2="80" y2="45" className="ch-glyph-line" />
    </svg>
  );
}

function NetworkGlyph() {
  return (
    <svg viewBox="0 0 90 70" className="ch-glyph" aria-hidden>
      <circle cx="20" cy="22" r="5" className="ch-glyph-dot" />
      <circle cx="70" cy="22" r="5" className="ch-glyph-dot" />
      <circle cx="45" cy="54" r="5" className="ch-glyph-dot" />
      <line x1="25" y1="25" x2="40" y2="50" className="ch-glyph-line" />
      <line x1="65" y1="25" x2="50" y2="50" className="ch-glyph-line" />
      <line x1="25" y1="22" x2="65" y2="22" className="ch-glyph-line" />
    </svg>
  );
}

const NODES = [
  {
    key: "object",
    name: "工业对象",
    duty: "锚定明确的工业对象",
    Glyph: ObjectGlyph,
  },
  {
    key: "terminal",
    name: "终端",
    duty: "采集与预处理数据",
    Glyph: TerminalGlyph,
  },
  {
    key: "module",
    name: "模组",
    duty: "联网与协议处理",
    Glyph: ModuleGlyph,
  },
  {
    key: "network",
    name: "网络",
    duty: "数据向外传输",
    Glyph: NetworkGlyph,
  },
] as const;

export default function A010CarrierChain({ step }: ChapterStepProps) {
  const active = Math.min(Math.max(step, 0), states.length - 1);
  const state = states[active]!;
  const lit = (i: number) => {
    if (i === 0) return active >= 2;
    if (i === 1) return active >= 0;
    if (i === 2) return active >= 1;
    return active >= 3;
  };

  return (
    <section className="ch-scene scene-pad" data-state={state} aria-label="A010 一条承载链">
      <header className="ch-head">
        <h1 className="ch-title">对象—终端—模组—网络：身份始终跟着对象</h1>
      </header>

      <div className="ch-main">
        <div className="ch-chain">
          {NODES.map((node, i) => (
            <div className="ch-slot" key={node.key}>
              <div className={`ch-node ch-node-${node.key}${lit(i) ? " is-lit" : ""}`}>
                <span className="ch-node-index hero-num">{`0${i + 1}`}</span>
                <node.Glyph />
                <span className="ch-node-name">{node.name}</span>
                <span className="ch-node-duty">{node.duty}</span>
                {node.key === "object" && (
                  <span className={`ch-anchor-tag${active >= 2 ? " is-on" : ""}`}>
                    <span className="ch-anchor-dot" aria-hidden />
                    工业ID
                  </span>
                )}
              </div>
              {i < NODES.length - 1 && (
                <span
                  className={`ch-link${lit(i) && lit(i + 1) ? " is-lit" : ""}${i === 3 ? "" : ""}`}
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>

        <div className={`ch-flow${active >= 3 ? " is-on" : ""}`} aria-hidden>
          <span className="ch-flow-label">数据流动</span>
          <span className="ch-flow-line" />
          <span className="ch-flow-label">身份跟随</span>
        </div>
      </div>

      <div className={`ch-judgment${active >= 3 ? " is-on" : ""}`} aria-hidden={active < 3}>
        <span className="ch-judgment-rule" aria-hidden />
        <p className="ch-judgment-text">数据沿对象、终端、模组、网络这条线向外流，身份始终跟着对象走</p>
      </div>
    </section>
  );
}
