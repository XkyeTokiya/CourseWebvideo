import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A005ValidationStations.css";

const states = [
  "evidence-condition-set",
  "contact-key-added",
  "prefix-goal-closed",
] as const;

const STATIONS = [
  {
    id: "01",
    zone: "条件",
    heading: "证明材料",
    detail: "来自授权来源，清晰、可核对",
    figure: "document",
  },
  {
    id: "02",
    zone: "关键",
    heading: "联系人",
    detail: "能承担申请之后的沟通",
    figure: "contact",
  },
  {
    id: "03",
    zone: "目标",
    heading: "自编码前缀",
    detail:
      "自编码前缀属于主体信息，由有权承接方认可，并与企业名称、申请主体保持一致",
    figure: "prefix",
  },
] as const;

function DocumentGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="cv-glyph" aria-hidden>
      <path className="cv-gs" d="M36 24 H70 L86 40 V96 H36 Z" pathLength={100} />
      <path className="cv-gs" d="M70 24 V40 H86" pathLength={100} />
      <path
        className="cv-gs"
        d="M48 56 H74 M48 68 H74 M48 80 H64"
        pathLength={100}
      />
      <circle className="cv-gf" cx="78" cy="86" r="8" />
    </svg>
  );
}

function ContactGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="cv-glyph" aria-hidden>
      <circle className="cv-gs" cx="60" cy="44" r="16" pathLength={100} />
      <path
        className="cv-gs"
        d="M30 96 c0 -17 13 -30 30 -30 s30 13 30 30"
        pathLength={100}
      />
      <path className="cv-gf" d="M84 30 h14 v18 h-14 z" />
    </svg>
  );
}

function PrefixGlyph() {
  return (
    <svg viewBox="0 0 120 120" className="cv-glyph" aria-hidden>
      <path className="cv-gs" d="M34 30 H26 V90 H34" pathLength={100} />
      <path className="cv-gs" d="M86 30 H94 V90 H86" pathLength={100} />
      <path
        className="cv-gs"
        d="M48 46 L42 78 M66 46 L60 78 M84 46 L78 78"
        pathLength={100}
      />
    </svg>
  );
}

const FIGURES = {
  document: DocumentGlyph,
  contact: ContactGlyph,
  prefix: PrefixGlyph,
} as const;

export default function A005ValidationStations({ step }: ChapterStepProps) {
  const state = states[step] ?? states[states.length - 1];
  const phase = Math.max(0, states.indexOf(state));

  return (
    <div className={`cv-scene scene-pad cv-phase-${phase}`}>
      <header className="cv-head">
        <div className="cv-head-main">
          <p className="cv-kicker">信息备齐后 · 进入校验</p>
          <h1 className="cv-title">
            校验<em>审什么</em>
          </h1>
        </div>
        <p className="cv-head-note">分开看三处</p>
      </header>

      <div className="rule cv-head-rule" />

      <div className="cv-main">
        <div className="cv-rail" aria-hidden>
          <span className="cv-rail-fill" />
        </div>
        <ol className="cv-stations">
          {STATIONS.map((station, i) => {
            const Figure = FIGURES[station.figure];
            return (
              <li
                key={station.id}
                className={`cv-station cv-station--${i}${
                  phase >= i ? " is-open" : ""
                }`}
                style={{ "--cv-i": String(i) } as CSSProperties}
              >
                <div className="cv-rail-cell">
                  <span className="cv-node hero-num">{station.id}</span>
                </div>
                <div className="cv-body">
                  <p className="cv-zone">{station.zone}</p>
                  <p className="cv-heading">{station.heading}</p>
                  <p className="cv-detail">{station.detail}</p>
                </div>
                <div className="cv-figure" aria-hidden>
                  <Figure />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
