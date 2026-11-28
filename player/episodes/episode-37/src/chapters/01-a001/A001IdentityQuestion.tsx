import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";
import "./A001IdentityQuestion.css";
import m001 from "./assets/M001.png";

const stateByStep = [
  "identity-question-raised",
  "three-problems-branched",
  "carrier-conclusion-returned",
] as const;

type State = (typeof stateByStep)[number];

const PROBLEMS = [
  {
    no: "01",
    name: "身份认证",
    desc: "系统得确认，对面确实是它所声称的那台设备，而不是冒充的。",
    glyph: "auth",
  },
  {
    no: "02",
    name: "异构互联",
    desc: "不同厂商、不同型号的设备，得能互相通上话。",
    glyph: "link",
  },
  {
    no: "03",
    name: "数据安全",
    desc: "数据要尽量避免被篡改、被泄漏。",
    glyph: "lock",
  },
] as const;

function AuthGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="iq-glyph" aria-hidden="true">
      <path
        className="iq-glyph-stroke"
        d="M24 4 41 11v15c0 9-8 16-17 19-9-3-17-10-17-19V11Z"
      />
      <path className="iq-glyph-accent" d="m16 24 6 6 11-12" />
    </svg>
  );
}

function LinkGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="iq-glyph" aria-hidden="true">
      <rect className="iq-glyph-stroke" x="4" y="17" width="14" height="14" />
      <rect className="iq-glyph-stroke" x="30" y="17" width="14" height="14" />
      <line className="iq-glyph-accent" x1="18" y1="24" x2="30" y2="24" />
      <circle className="iq-glyph-fill" cx="24" cy="24" r="3.2" />
    </svg>
  );
}

function LockGlyph() {
  return (
    <svg viewBox="0 0 48 48" className="iq-glyph" aria-hidden="true">
      <rect className="iq-glyph-stroke" x="8" y="21" width="32" height="21" />
      <path className="iq-glyph-stroke" d="M16 21v-6a8 8 0 0 1 16 0v6" />
      <circle className="iq-glyph-accent-fill" cx="24" cy="30" r="3.4" />
      <line className="iq-glyph-accent" x1="24" y1="33" x2="24" y2="38" />
    </svg>
  );
}

function CarrierGlyph() {
  return (
    <svg viewBox="0 0 120 80" className="iq-carrier-glyph" aria-hidden="true">
      <rect className="iq-carrier-card" x="6" y="12" width="62" height="52" rx="7" />
      <rect className="iq-carrier-chip" x="18" y="26" width="18" height="16" rx="2" />
      <path className="iq-carrier-chip-lines" d="M18 31h18M18 37h18M24 26v16M31 26v16" />
      <path className="iq-carrier-wave" d="M80 28c7 7 7 17 0 24" />
      <path className="iq-carrier-wave" d="M90 18c13 12 13 31 0 44" />
      <circle className="iq-carrier-spark" cx="80" cy="40" r="2.4" />
    </svg>
  );
}

const GLYPHS = {
  auth: AuthGlyph,
  link: LinkGlyph,
  lock: LockGlyph,
} as const;

export default function A001IdentityQuestion({ step }: ChapterStepProps) {
  const state: State = stateByStep[step] ?? stateByStep[stateByStep.length - 1]!;
  const concluded = state === "carrier-conclusion-returned";

  return (
    <div className={`iq-scene scene-pad is-${state}`}>
      <header className="iq-header">
        <div className="iq-anchor">
          <span className="iq-anchor-code hero-num">T0</span>
          <div className="iq-anchor-copy">
            <p className="iq-anchor-kicker">现场时间锚</p>
            <p className="iq-anchor-title">工业现场 · 设备接入</p>
          </div>
        </div>
        <div className="iq-context">
          <span className="iq-context-tag">现场状态</span>
          <p className="iq-context-line">设备接上网络，系统要管它、调度它、跟它交换数据</p>
        </div>
      </header>

      <div className="iq-main">
        <figure className="iq-media card">
          <div className="iq-photo">
            <img src={m001} alt="工业现场设备接入与安全检查语境（占位图，正式素材待提供）" />
          </div>
          <figcaption className="iq-media-caption">
            <span className="iq-media-tag">现场语境 · 占位图</span>
            <span className="iq-media-desc">设备接上网络，身份却还没有被说明</span>
          </figcaption>
          <div className="iq-signal" aria-hidden="true">
            <span className="iq-signal-label">接入链路</span>
            <div className="iq-signal-track">
              <span className="iq-sig-node">设备</span>
              <span className="iq-sig-line">
                <i className="iq-sig-run" />
              </span>
              <span className="iq-sig-node">网络</span>
              <span className="iq-sig-line">
                <i className="iq-sig-run iq-sig-run-late" />
              </span>
              <span className="iq-sig-node is-unknown">身份？</span>
            </div>
          </div>
        </figure>

        <div className="iq-panel">
          <div className="iq-question">
            <p className="iq-kicker">系统要回答的第一件事</p>
            <h1 className="iq-hero">
              这个终端<em>到底是谁？</em>
            </h1>
            <p className="iq-sub">身份说不清楚，后面的认证、互联、数据安全，全都无从谈起。</p>
          </div>

          <div className="iq-branch">
            <span className="iq-spine" aria-hidden="true" />
            <div className="iq-empty" aria-hidden="true">
              <span className="iq-empty-badge">现场问题</span>
              <span className="iq-empty-mark">?</span>
              <span className="iq-empty-note">设备接上了，身份还没被说明</span>
            </div>
            <ol className="iq-problems">
              {PROBLEMS.map((item, index) => {
                const Glyph = GLYPHS[item.glyph];
                return (
                  <li
                    key={item.no}
                    className="iq-problem"
                    style={{ "--iq-i": String(index) } as CSSProperties}
                  >
                    <span className="iq-node-dot" aria-hidden="true" />
                    <span className="iq-problem-no hero-num">{item.no}</span>
                    <div className="iq-problem-body">
                      <p className="iq-problem-name">{item.name}</p>
                      <p className="iq-problem-desc">{item.desc}</p>
                    </div>
                    <Glyph />
                  </li>
                );
              })}
            </ol>
            <p className="iq-branch-caption">围绕身份问题，三类典型麻烦</p>
          </div>
        </div>
      </div>

      <div className="iq-conclusion" aria-hidden={!concluded}>
        <div className="iq-conclusion-plate">
          <span className="iq-conclusion-mark" aria-hidden="true" />
          <div className="iq-conclusion-copy">
            <p className="iq-conclusion-kicker">三类问题收束到一类载体</p>
            <p className="iq-conclusion-hero">主动标识载体</p>
            <p className="iq-conclusion-sub">围绕这三类问题出现的一类载体</p>
          </div>
          <CarrierGlyph />
        </div>
      </div>
    </div>
  );
}
